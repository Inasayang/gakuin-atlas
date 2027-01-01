import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import { fetchFuriganaBatch } from '../api/client';
import { TRANSLATIONS } from '../i18n/translations';
import type { FuriganaSegment, Locale } from '../shared/types';

const KANJI_RE = /[\u4E00-\u9FFF\u3400-\u4DBF\uF900-\uFAFF々]/;
const STORAGE_KEY = 'gakuin-furigana-cache-v1';
const MAX_STORAGE_ENTRIES = 1600;

// Shared synchronous cache + granular per-text pub/sub (zero broadcast re-renders)
const memoryCache = new Map<string, FuriganaSegment[]>();
const inflightSet = new Set<string>();
const pendingQueue = new Set<string>();
const textSubscribers = new Map<string, Set<() => void>>();

let flushTimer: number | null = null;
let persistTimer: number | null = null;
let storageHydrated = false;

function hydrateFromSessionStorage() {
  if (storageHydrated || typeof window === 'undefined') return;
  storageHydrated = true;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, FuriganaSegment[]>;
    if (parsed && typeof parsed === 'object') {
      for (const [k, v] of Object.entries(parsed)) {
        if (Array.isArray(v)) memoryCache.set(k, v);
      }
    }
  } catch {
    // ignore storage errors
  }
}

function schedulePersistToSessionStorage() {
  if (typeof window === 'undefined' || persistTimer !== null) return;
  persistTimer = window.setTimeout(() => {
    persistTimer = null;
    try {
      const entries = Array.from(memoryCache.entries()).slice(-MAX_STORAGE_ENTRIES);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch {
      // ignore quota errors
    }
  }, 400);
}

function notifyTextSubscribers(keys: string[]) {
  for (let i = 0; i < keys.length; i++) {
    const subs = textSubscribers.get(keys[i]);
    if (!subs) continue;
    for (const fn of subs) {
      fn();
    }
  }
}

async function flushBatch() {
  flushTimer = null;
  if (pendingQueue.size === 0) return;

  const batch = Array.from(pendingQueue).slice(0, 450);
  for (let i = 0; i < batch.length; i++) {
    const text = batch[i];
    pendingQueue.delete(text);
    inflightSet.add(text);
  }

  try {
    const results = await fetchFuriganaBatch(batch);
    const updatedKeys: string[] = [];
    for (const [key, segs] of Object.entries(results)) {
      memoryCache.set(key, segs);
      updatedKeys.push(key);
    }
    if (updatedKeys.length > 0) {
      schedulePersistToSessionStorage();
      notifyTextSubscribers(updatedKeys);
    }
  } catch {
    // silently keep plain kanji if request fails
  } finally {
    for (let i = 0; i < batch.length; i++) {
      inflightSet.delete(batch[i]);
    }
    if (pendingQueue.size > 0 && flushTimer === null && typeof window !== 'undefined') {
      flushTimer = window.setTimeout(flushBatch, 16);
    }
  }
}

function enqueueText(text: string) {
  if (!text || !KANJI_RE.test(text)) return;
  if (memoryCache.has(text) || inflightSet.has(text) || pendingQueue.has(text)) return;
  pendingQueue.add(text);
  if (flushTimer === null && typeof window !== 'undefined') {
    flushTimer = window.setTimeout(flushBatch, 12);
  }
}

function subscribeToText(text: string, listener: () => void): () => void {
  if (memoryCache.has(text)) {
    return () => {};
  }
  let set = textSubscribers.get(text);
  if (!set) {
    set = new Set();
    textSubscribers.set(text, set);
  }
  set.add(listener);
  enqueueText(text);
  return () => {
    const existing = textSubscribers.get(text);
    if (!existing) return;
    existing.delete(listener);
    if (existing.size === 0) {
      textSubscribers.delete(text);
    }
  };
}

function collectObjectStrings(obj: unknown, out: string[] = []): string[] {
  if (typeof obj === 'string') {
    if (KANJI_RE.test(obj)) out.push(obj);
  } else if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) collectObjectStrings(obj[i], out);
  } else if (obj && typeof obj === 'object') {
    for (const val of Object.values(obj)) collectObjectStrings(val, out);
  }
  return out;
}

const STATIC_FOOTER_JA = [
  'MEXT 学校基本調査',
  'JASSO 外国人留学生在籍状況調査',
  'NII KAKEN 科学研究費データベース',
  '日本語',
];

const FuriganaEnabledContext = createContext<boolean>(false);

export const FuriganaProvider: React.FC<{
  locale: Locale;
  furiganaEnabled?: boolean;
  children: React.ReactNode;
}> = ({ locale, furiganaEnabled = true, children }) => {
  const enabled = locale === 'ja' && furiganaEnabled;

  // Hydrate session cache synchronously once on mount / enable and pre-warm Japanese UI strings
  useEffect(() => {
    hydrateFromSessionStorage();
    if (!enabled) return;
    const uiStrings = [...collectObjectStrings(TRANSLATIONS.ja), ...STATIC_FOOTER_JA];
    let queued = false;
    for (let i = 0; i < uiStrings.length; i++) {
      const s = uiStrings[i];
      if (!memoryCache.has(s) && !inflightSet.has(s)) {
        pendingQueue.add(s);
        queued = true;
      }
    }
    if (queued && flushTimer === null) {
      flushTimer = window.setTimeout(flushBatch, 0);
    }
  }, [enabled]);

  return (
    <FuriganaEnabledContext.Provider value={enabled}>
      {children}
    </FuriganaEnabledContext.Provider>
  );
};

const RubyAnnotated: React.FC<{ text: string }> = React.memo(({ text }) => {
  hydrateFromSessionStorage();
  const segments = useSyncExternalStore(
    (cb) => subscribeToText(text, cb),
    () => memoryCache.get(text),
    () => memoryCache.get(text)
  );

  if (!segments) {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((seg, idx) =>
        seg.r ? (
          <ruby key={idx} className="ja-ruby">
            {seg.t}
            <rp>(</rp>
            <rt>{seg.r}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <React.Fragment key={idx}>{seg.t}</React.Fragment>
        )
      )}
    </>
  );
});

/**
 * Renders Japanese text with <ruby>/<rt> furigana automatically whenever the
 * app locale is set to Japanese ('ja') and the furigana switch is enabled.
 * Uses granular per-text subscriptions so cached texts never re-render when new batches load.
 */
export const Ruby: React.FC<{
  text: string | null | undefined;
  force?: boolean;
}> = React.memo(({ text, force = false }) => {
  const enabled = useContext(FuriganaEnabledContext);

  if (!text) return null;
  if ((!enabled && !force) || !KANJI_RE.test(text)) {
    return <>{text}</>;
  }

  return <RubyAnnotated text={text} />;
});
