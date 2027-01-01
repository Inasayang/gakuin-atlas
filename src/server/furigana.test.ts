import { describe, expect, it } from 'bun:test';
import { TRANSLATIONS } from '../i18n/translations';
import {
  KANJI_REGEX,
  alignKanjiReading,
  annotateJapaneseBatch,
  annotateJapaneseText,
} from './furigana';
import { SEED_UNIVERSITIES } from './seedUniversities';

function collectStrings(obj: unknown, out: string[] = []): string[] {
  if (typeof obj === 'string') {
    out.push(obj);
  } else if (Array.isArray(obj)) {
    for (const item of obj) collectStrings(item, out);
  } else if (obj && typeof obj === 'object') {
    for (const val of Object.values(obj)) collectStrings(val, out);
  }
  return out;
}

describe('Japanese furigana annotation engine', () => {
  it('aligns mixed kanji + okurigana cleanly without annotating kana', () => {
    expect(alignKanjiReading('調べる', 'しらべる')).toEqual([
      { t: '調', r: 'しら' },
      { t: 'べる' },
    ]);

    expect(alignKanjiReading('お茶の水', 'おちゃのみず')).toEqual([
      { t: 'お' },
      { t: '茶', r: 'ちゃ' },
      { t: 'の' },
      { t: '水', r: 'みず' },
    ]);

    expect(alignKanjiReading('ひらがなとABC', 'ひらがなとABC')).toEqual([
      { t: 'ひらがなとABC' },
    ]);
  });

  it('uses curated academic readings for university tiers and proper nouns', async () => {
    const cases: Array<[string, string]> = [
      ['旧帝大', 'きゅうていだい'],
      ['関関同立', 'かんかんどうりつ'],
      ['成成明学', 'せいせいめいがく'],
      ['日東駒専', 'にっとうこません'],
      ['産近甲龍', 'さんきんこうりゅう'],
      ['慶應義塾大学', 'けいおうぎじゅくだいがく'],
      ['関西学院大学', 'かんせいがくいんだいがく'],
      ['東京大学', 'とうきょうだいがく'],
    ];

    for (const [input, expectedReading] of cases) {
      const segs = await annotateJapaneseText(input);
      const reading = segs.map((s) => s.r ?? s.t).join('');
      expect(reading).toBe(expectedReading);
    }
  });

  it('leaves okurigana unannotated in full Japanese sentences', async () => {
    const segs = await annotateJapaneseText('旧帝大・国公立・私立大学院を調べる');
    const shiraberuKanji = segs.find((s) => s.t === '調');
    expect(shiraberuKanji).toEqual({ t: '調', r: 'しら' });
    expect(segs.some((s) => s.t.includes('べる') && !s.r)).toBe(true);
    expect(segs.find((s) => s.t === '旧帝大')).toEqual({ t: '旧帝大', r: 'きゅうていだい' });
  });

  it('annotates every kanji across all 670 MEXT graduate universities', async () => {
    const missing: string[] = [];
    for (const u of SEED_UNIVERSITIES) {
      const segs = await annotateJapaneseText(u.name.ja);
      for (const seg of segs) {
        if (KANJI_REGEX.test(seg.t) && !seg.r) {
          missing.push(`${u.name.ja} -> "${seg.t}"`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('annotates every kanji across all TRANSLATIONS.ja UI strings', async () => {
    const strings = collectStrings(TRANSLATIONS.ja).filter((s) => KANJI_REGEX.test(s));
    const missing: string[] = [];

    for (const text of strings) {
      const segs = await annotateJapaneseText(text);
      for (const seg of segs) {
        if (KANJI_REGEX.test(seg.t) && !seg.r) {
          missing.push(`${text} -> "${seg.t}"`);
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it('deduplicates and annotates batches accurately', async () => {
    const res = await annotateJapaneseBatch(['東京大学', '東京大学', '京都大学', 'Gakuin Atlas']);
    expect(Object.keys(res).sort()).toEqual(['Gakuin Atlas', '京都大学', '東京大学']);
    expect(res['Gakuin Atlas']).toEqual([{ t: 'Gakuin Atlas' }]);
    expect(res['京都大学'].map((s) => s.r ?? s.t).join('')).toBe('きょうとだいがく');
  });
});
