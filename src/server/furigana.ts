import kuromoji, { type IpadicFeatures, type Tokenizer } from 'kuromoji';
import path from 'node:path';
import { TRANSLATIONS } from '../i18n/translations';
import type { FuriganaSegment } from '../shared/types';

export const KANJI_REGEX = /[\u4E00-\u9FFF\u3400-\u4DBF\uF900-\uFAFF々]/;
const KATAKANA_REGEX = /[\u30A1-\u30F6]/g;
const HIRAGANA_ONLY_REGEX = /^[\u3041-\u3096\u309D\u309Eー]+$/;

/**
 * Curated academic, university, and proper-noun readings that IPADIC either
 * omits or misreads (e.g. university tier abbreviations, rare kanji in school
 * names, and researcher names).
 */
const CUSTOM_READINGS: Record<string, string> = {
  // University tier & group acronyms
  旧帝大: 'きゅうていだい',
  難関国公立: 'なんかんこっこうりつ',
  上位国公立: 'じょういこっこうりつ',
  地方国立: 'ちほうこくりつ',
  早慶上理: 'そうけいじょうり',
  関関同立: 'かんかんどうりつ',
  成成明学: 'せいせいめいがく',
  四工大: 'よんこうだい',
  日東駒専: 'にっとうこません',
  産近甲龍: 'さんきんこうりゅう',
  東京一工: 'とうきょういっこう',
  農繊名電: 'のうせんめいでん',

  // University proper names & rare kanji verified across all 670 MEXT schools
  慶應義塾: 'けいおうぎじゅく',
  早稲田: 'わせだ',
  一橋: 'ひとつばし',
  お茶の水: 'おちゃのみず',
  関西学院: 'かんせいがくいん',
  関西大学: 'かんさいだいがく',
  同志社: 'どうししゃ',
  立命館: 'りつめいかん',
  東京科学大学: 'とうきょうかがくだいがく',
  東京藝術大学: 'とうきょうげいじゅつだいがく',
  東京芸術大学: 'とうきょうげいじゅつだいがく',
  東京農工大学: 'とうきょうのうこうだいがく',
  電気通信大学: 'でんきつうしんだいがく',
  京都工芸繊維大学: 'きょうとこうげいせんいだいがく',
  奈良先端科学技術大学院大学: 'ならせんたんかがくぎじゅつだいがくいんだいがく',
  沖縄科学技術大学院大学: 'おきなわかがくぎじゅつだいがくいんだいがく',
  北陸先端科学技術大学院大学: 'ほくりくせんたんかがくぎじゅつだいがくいんだいがく',
  総合研究大学院大学: 'そうごうけんきゅうだいがくいんだいがく',
  尚絅: 'しょうけい',
  星槎: 'せいさ',
  聖隷: 'せいれい',
  成蹊: 'せいけい',
  成城: 'せいじょう',
  獨協: 'どっきょう',
  國學院: 'こくがくいん',
  駒澤: 'こまざわ',
  龍谷: 'りゅうこく',
  甲南: 'こうなん',
  芝浦: 'しばうら',
  工学院: 'こうがくいん',
  畿央: 'きおう',
  就実: 'しゅうじつ',

  // Academic & research terminology
  協働: 'きょうどう',
  鍼灸: 'しんきゅう',
  耐量子: 'たいりょうし',
  科研費: 'かがくけんきゅうひ',
  科学研究費: 'かがくけんきゅうひ',
  学校基本調査: 'がっこうきほんちょうさ',
  外国人留学生在籍状況調査: 'がいこくじんりゅうがくせいざいせきじょうきょうちょうさ',
  文部科学省: 'もんぶかがくしょう',
  振仮名: 'ふりがな',
  実質倍率: 'じっしつばいりつ',
  初年度: 'しょねんど',
  全大学: 'ぜんだいがく',
  全日本: 'ぜんにほん',

  // Verified Former Imperial University professor names
  '原田 達也': 'はらだ たつや',
  '川口 大司': 'かわぐち だいじ',
  '岡田 慧': 'おかだ けい',
  '中辻 知': 'なかつじ さとる',
  '杉山 将': 'すぎやま まさし',
  '岡田 随象': 'おかだ ゆきのり',
  '東原 和成': 'とうはら かずしげ',
  '河東 泰之': 'かわひがし やすゆき',
  '苗村 健': 'なえむら たけし',
  '城山 英明': 'しろやま ひであき',
  '鹿島 久嗣': 'かしま ひさし',
  '野田 進': 'のだ すすむ',
  '諸富 徹': 'もろとみ とおる',
  '高橋 淳': 'たかはし じゅん',
  '髙村 仁': 'たかむら ひとし',
  '乾 健太郎': 'いぬい けんたろう',
  '鈴木 潤': 'すずき じゅん',
  '佐藤 宇史': 'さとう たかふみ',
  '櫻井 幸一': 'さくらい こういち',
  '佐々木 一成': 'ささき かずなり',
  '伊藤 衡平': 'いとう こうへい',
  '尾方 義人': 'おがた よしと',
  '長谷山 美紀': 'はせやま みき',
  '川村 秀憲': 'かわむら ひでのり',
  '野口 伸': 'のぐち のぼる',
  '瀬戸口 剛': 'せとぐち つよし',
  '楠本 真二': 'くすもと しんじ',
  '竹田 潔': 'たけだ きよし',
  '石井 優': 'いしい まさる',
  '石川 将人': 'いしかわ まさと',
  '武田 一哉': 'たけだ かずや',
  '笠原 次郎': 'かさはら じろう',
  '原 進': 'はら すすむ',
  '山口 茂弘': 'やまぐち しげひろ',
  随象: 'ゆきのり',
  宇史: 'たかふみ',
  衡平: 'こうへい',
  茂弘: 'しげひろ',
  髙村: 'たかむら',
  長谷山: 'はせやま',

  // Verified Top National & Sokeijori professor names
  '岡崎 直観': 'おかざき なおあき',
  '祝迫 得夫': 'いわいさこ とくお',
  '宮崎 智視': 'みやざき ともみ',
  '福井 和広': 'ふくい かずひろ',
  '吉岡 克成': 'よしおか かつなり',
  '下村 義弘': 'しもむら よしひろ',
  '岡本 正吾': 'おかもと しょうご',
  '黄瀬 浩一': 'きせ こういち',
  '平嶋 宗': 'ひらしま つかさ',
  '安藤 敏夫': 'あんどう としお',
  '直井 勝彦': 'なおい かつひこ',
  '柳井 啓司': 'やない けいじ',
  '山名 早人': 'やまな はやと',
  '杉浦 裕太': 'すぎうら ゆうた',
  '中野 晃一': 'なかの こういち',
  '桂田 浩一': 'かつらだ こういち',
  直観: 'なおあき',
  祝迫: 'いわいさこ',
  得夫: 'とくお',
  智視: 'ともみ',
  黄瀬: 'きせ',
  平嶋: 'ひらしま',
  早人: 'はやと',
  桂田: 'かつらだ',

  // Verified Kankandoritsu & MARCH professor names
  '奥田 正浩': 'おくだ まさひろ',
  '陳 延偉': 'ちん えんい',
  '玉田 俊平太': 'たまだ しゅんぺいた',
  '徳丸 正孝': 'とくまる まさたか',
  '宮下 芳明': 'みやした ほうめい',
  '黒岩 健一郎': 'くろいわ けんいちろう',
  '内山 泰伸': 'うちやま やすのぶ',
  '牧野 光則': 'まきの みつのり',
  '彌冨 仁': 'いやとみ ひとし',
  陳: 'ちん',
  延偉: 'えんい',
  俊平太: 'しゅんぺいた',
  徳丸: 'とくまる',
  芳明: 'ほうめい',
  泰伸: 'やすのぶ',
  光則: 'みつのり',
  彌冨: 'いやとみ',

  // Verified Regional National professor names
  '李 晃伸': 'り あきのぶ',
  '魚谷 繁礼': 'うおや しげのり',
  '趙 孟佑': 'ちょう めんう',
  '小林 貴訓': 'こばやし よしのり',
  '小野寺 理': 'おのでら おさむ',
  '川人 祥二': 'かわひと しょうじ',
  '遠藤 守信': 'えんどう もりのぶ',
  '河本 薫': 'こうもと かおる',
  '百瀬 健': 'ももせ たけし',
  '有吉 紅也': 'ありよし こうや',
  晃伸: 'あきのぶ',
  魚谷: 'うおや',
  繁礼: 'しげのり',
  趙: 'ちょう',
  孟佑: 'めんう',
  貴訓: 'よしのり',
  小野寺: 'おのでら',
  川人: 'かわひと',
  守信: 'もりのぶ',
  河本: 'こうもと',
  百瀬: 'ももせ',
  紅也: 'こうや',

  // Verified Seiseimeigaku & 4-Tech professor names
  '中野 有紀子': 'なかの ゆきこ',
  '俵木 悟': 'ひょうき さとる',
  '浪岡 新太郎': 'なみおか しんたろう',
  '浅岡 千利世': 'あさおか ちとせ',
  '上野 誠': 'うえの まこと',
  '茶野 努': 'ちゃの つとむ',
  '新熊 亮一': 'しんくま りょういち',
  '伊東 明美': 'いとう あけみ',
  '寺田 真敏': 'てらだ まさと',
  '久田 嘉章': 'ひさだ よしあき',
  有紀子: 'ゆきこ',
  俵木: 'ひょうき',
  浪岡: 'なみおか',
  浅岡: 'あさおか',
  千利世: 'ちとせ',
  茶野: 'ちゃの',
  新熊: 'しんくま',
  真敏: 'まさと',
  嘉章: 'よしあき',

  // Verified Nittokomasen & Sankinkoryu professor names
  '古賀 太': 'こが ふとし',
  '坂村 健': 'さかむら けん',
  '藤田 博康': 'ふじた ひろやす',
  '青木 章通': 'あおき あきみち',
  '平井 重行': 'ひらい しげゆき',
  '澤田 好史': 'さわだ よしふみ',
  '杉本 直己': 'すぎもと なおき',
  '岡田 至弘': 'おかだ よしひろ',
  古賀: 'こが',
  坂村: 'さかむら',
  博康: 'ひろやす',
  章通: 'あきみち',
  重行: 'しげゆき',
  澤田: 'さわだ',
  好史: 'よしふみ',
  至弘: 'よしひろ',

  // Researcher names with non-IPADIC kanji
  '沈 建仁': 'しん けんじん',
  '李 磊': 'り らい',
  沈: 'しん',
  磊: 'らい',
};

const CUSTOM_KEYS_SORTED = Object.keys(CUSTOM_READINGS).sort((a, b) => b.length - a.length);
const CUSTOM_PATTERN = new RegExp(
  CUSTOM_KEYS_SORTED.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'g'
);

let tokenizerPromise: Promise<Tokenizer<IpadicFeatures>> | null = null;
const MAX_CACHE_SIZE = 25000;
const furiganaCache = new Map<string, FuriganaSegment[]>();

export function katakanaToHiragana(input: string): string {
  return input.replace(KATAKANA_REGEX, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

/**
 * Aligns a mixed kanji + kana token (such as "調べる" -> "しらべる" or
 * "お茶の水" -> "おちゃのみず") so only the kanji spans receive furigana,
 * leaving okurigana and particles unannotated.
 */
export function alignKanjiReading(surface: string, hiraReading: string): FuriganaSegment[] {
  if (!KANJI_REGEX.test(surface)) {
    return [{ t: surface }];
  }
  if (!hiraReading || hiraReading === surface) {
    return [{ t: surface }];
  }

  // Split surface into alternating kanji vs non-kanji runs
  const runs: { text: string; isKanji: boolean }[] = [];
  for (const ch of surface) {
    const isKanji = KANJI_REGEX.test(ch);
    const last = runs[runs.length - 1];
    if (last && last.isKanji === isKanji) {
      last.text += ch;
    } else {
      runs.push({ text: ch, isKanji });
    }
  }

  // Pure kanji run (e.g. 東京大学)
  if (runs.length === 1 && runs[0].isKanji) {
    return [{ t: surface, r: hiraReading }];
  }

  // Build regex matching the literal kana runs (converted to hiragana) against hiraReading
  let pattern = '^';
  const kanjiIndices: number[] = [];
  for (let i = 0; i < runs.length; i++) {
    const run = runs[i];
    if (run.isKanji) {
      pattern += '(.+?)';
      kanjiIndices.push(i);
    } else {
      const normalizedKana = katakanaToHiragana(run.text);
      if (!HIRAGANA_ONLY_REGEX.test(normalizedKana) && normalizedKana !== ' ') {
        // Non-kana punctuation/digits inside token: annotate whole surface safely
        return [{ t: surface, r: hiraReading }];
      }
      pattern += normalizedKana.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
  }
  pattern += '$';

  const match = new RegExp(pattern).exec(hiraReading);
  if (!match) {
    return [{ t: surface, r: hiraReading }];
  }

  const out: FuriganaSegment[] = [];
  let captureIdx = 1;
  for (let i = 0; i < runs.length; i++) {
    const run = runs[i];
    if (run.isKanji) {
      out.push({ t: run.text, r: match[captureIdx++] });
    } else {
      out.push({ t: run.text });
    }
  }
  return out;
}

function mergePlainSegments(segments: FuriganaSegment[]): FuriganaSegment[] {
  const merged: FuriganaSegment[] = [];
  for (const seg of segments) {
    if (!seg.t) continue;
    const prev = merged[merged.length - 1];
    if (prev && !prev.r && !seg.r) {
      prev.t += seg.t;
    } else {
      merged.push(seg.r ? { t: seg.t, r: seg.r } : { t: seg.t });
    }
  }
  return merged;
}

function getTokenizer(): Promise<Tokenizer<IpadicFeatures>> {
  if (!tokenizerPromise) {
    const dicPath = path.resolve(process.cwd(), 'node_modules/kuromoji/dict');
    tokenizerPromise = new Promise((resolve, reject) => {
      kuromoji.builder({ dicPath }).build((err, tokenizer) => {
        if (err || !tokenizer) {
          tokenizerPromise = null;
          reject(err ?? new Error('Failed to initialize kuromoji tokenizer'));
          return;
        }
        resolve(tokenizer);
      });
    });
  }
  return tokenizerPromise;
}

function collectJaStrings(obj: unknown, out: string[] = []): string[] {
  if (typeof obj === 'string') {
    if (KANJI_REGEX.test(obj)) out.push(obj);
  } else if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) collectJaStrings(obj[i], out);
  } else if (obj && typeof obj === 'object') {
    for (const val of Object.values(obj)) collectJaStrings(val, out);
  }
  return out;
}

export async function warmFuriganaTokenizer(extraTexts: string[] = []): Promise<void> {
  await getTokenizer();
  const uiStrings = collectJaStrings(TRANSLATIONS.ja);
  await annotateJapaneseBatch([...uiStrings, ...extraTexts]);
}

function tokenizeChunkWithKuromoji(
  chunk: string,
  tokenizer: Tokenizer<IpadicFeatures>
): FuriganaSegment[] {
  if (!chunk) return [];
  if (!KANJI_REGEX.test(chunk)) {
    return [{ t: chunk }];
  }

  const tokens = tokenizer.tokenize(chunk);
  const out: FuriganaSegment[] = [];

  for (const token of tokens) {
    const surface = token.surface_form;
    if (!KANJI_REGEX.test(surface)) {
      out.push({ t: surface });
      continue;
    }

    const rawReading = token.reading && token.reading !== '*' ? token.reading : '';
    if (!rawReading) {
      out.push({ t: surface });
      continue;
    }

    const hira = katakanaToHiragana(rawReading);
    out.push(...alignKanjiReading(surface, hira));
  }

  return out;
}

export async function annotateJapaneseText(text: string): Promise<FuriganaSegment[]> {
  if (!text) return [];
  if (!KANJI_REGEX.test(text)) {
    return [{ t: text }];
  }

  const cached = furiganaCache.get(text);
  if (cached) return cached;

  const tokenizer = await getTokenizer();
  const segments: FuriganaSegment[] = [];

  let lastIndex = 0;
  CUSTOM_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = CUSTOM_PATTERN.exec(text)) !== null) {
    const start = match.index;
    const matchedText = match[0];

    if (start > lastIndex) {
      segments.push(...tokenizeChunkWithKuromoji(text.slice(lastIndex, start), tokenizer));
    }

    const reading = CUSTOM_READINGS[matchedText];
    segments.push(...alignKanjiReading(matchedText, reading));
    lastIndex = start + matchedText.length;
  }

  if (lastIndex < text.length) {
    segments.push(...tokenizeChunkWithKuromoji(text.slice(lastIndex), tokenizer));
  }

  const result = mergePlainSegments(segments);

  if (furiganaCache.size >= MAX_CACHE_SIZE) {
    const firstKey = furiganaCache.keys().next().value;
    if (firstKey !== undefined) furiganaCache.delete(firstKey);
  }
  furiganaCache.set(text, result);

  return result;
}

export async function annotateJapaneseBatch(
  texts: string[]
): Promise<Record<string, FuriganaSegment[]>> {
  const unique = Array.from(new Set(texts.filter((s) => typeof s === 'string' && s.length > 0)));
  const items: Record<string, FuriganaSegment[]> = {};

  for (const text of unique) {
    items[text] = await annotateJapaneseText(text);
  }

  return items;
}
