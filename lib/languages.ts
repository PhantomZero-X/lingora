import type { Language, LangSlug } from "./types";
import { japaneseLessons } from "./lessons-japanese";
import { englishLessons } from "./lessons-english";
import { mandarinLessons } from "./lessons-mandarin";
import { italianLessons } from "./lessons-italian";

export const LANGUAGES: Language[] = [
  {
    slug: "japanese",
    name: "Japanese",
    nativeName: "日本語",
    locale: "ja-JP",
    scriptSample: "あいうえお",
    scriptLabel: "Hiragana, katakana & kanji",
    accent: "#e0342f",
    accentSoft: "#fdeceb",
    tagline: "Three scripts, endless politeness, zero plural headaches.",
    overview:
      "Japanese is spoken by about 125 million people, almost all of them in Japan. It looks intimidating because it mixes three writing systems, but the grammar is surprisingly regular: verbs always end the sentence, words never change for plural or gender, and pronunciation uses a small set of clean syllables. The real challenge is kanji and the layers of politeness — both of which you can build up gradually.",
    speakers: "~125 million speakers",
    difficulty: "Hard for English speakers",
    difficultyNote:
      "The U.S. Foreign Service Institute puts Japanese in its hardest category for English speakers, mostly because of kanji and politeness levels. Everyday spoken Japanese, though, comes together faster than the reputation suggests.",
    writingSystem: [
      "Hiragana (あいうえお) — 46 phonetic characters used for native words and grammar endings. Learn this first; it unlocks dictionaries and pronunciation.",
      "Katakana (アイウエオ) — the same 46 sounds in sharper shapes, used for foreign loanwords like コーヒー (kōhī, coffee) and emphasis.",
      "Kanji (漢字) — characters borrowed from Chinese that carry meaning, e.g. 水 (water), 山 (mountain). Around 2,136 are in everyday official use, but the first few hundred cover a huge share of daily text.",
      "Romaji — Japanese written in Latin letters. Lingora shows romaji under every word so you can start speaking on day one while you learn kana.",
    ],
    pronunciation: [
      "Five pure vowels: a, i, u, e, o — always short and crisp, never gliding like English diphthongs.",
      "Almost every syllable ends in a vowel (ka, shi, tsu), so words flow evenly. The one exception is ん (n).",
      "Long vowels change meaning: おばさん (obasan, aunt) vs おばあさん (obāsan, grandmother). Hold the sound for a full extra beat.",
      "Pitch accent exists but beginners are understood without it. Focus on clear syllables first.",
    ],
    studyTips: [
      "Learn hiragana in the first week — it takes a few hours total and removes your dependence on romaji.",
      "Study verbs in polite ます (masu) form first; it is safe with almost everyone.",
      "Learn kanji inside words you already know (水 in 水曜日, Wednesday) instead of memorizing characters in isolation.",
      "Shadow short audio: repeat phrases out loud immediately after hearing them to lock in rhythm.",
    ],
    lessons: japaneseLessons,
  },
  {
    slug: "english",
    name: "English",
    nativeName: "English",
    locale: "en-US",
    scriptSample: "Aa Bb Cc",
    scriptLabel: "Latin alphabet, 26 letters",
    accent: "#2563eb",
    accentSoft: "#e8effd",
    tagline: "The world's shared second language — messy spelling, simple grammar.",
    overview:
      "English has roughly 380 million native speakers and well over a billion people who use it as a second language, making it the default language of travel, business, science, and the internet. Its grammar is comparatively forgiving — no gendered nouns, almost no verb conjugation — but its spelling-to-sound rules are famously irregular, so listening and speaking practice matter from the start.",
    speakers: "~1.5 billion speakers worldwide",
    difficulty: "Moderate",
    difficultyNote:
      "Basic conversation comes quickly thanks to simple grammar and huge exposure through media. The long tail — articles (a/the), phrasal verbs, and unpredictable pronunciation — is what takes years to polish.",
    writingSystem: [
      "26 letters, written left to right, with spaces between words.",
      "Spelling is historical, not phonetic: 'through', 'tough', and 'though' all end differently in sound. Learn each word's pronunciation with the word itself.",
      "Capital letters start sentences and mark proper nouns (names of people, places, days, languages).",
      "Lingora shows a simple pronunciation respelling for every word, with the stressed syllable in CAPS.",
    ],
    pronunciation: [
      "Word stress is crucial: 'PHO-to-graph' vs 'pho-TOG-ra-phy'. Stress the wrong syllable and people may not recognize the word.",
      "Unstressed vowels shrink to a weak 'uh' sound (schwa): 'about' sounds like 'uh-BOUT'.",
      "The 'th' sounds (think, this) don't exist in most languages — put your tongue lightly between your teeth.",
      "Final consonants matter: 'cap' and 'cab', 'bus' and 'buzz' differ only at the end.",
    ],
    studyTips: [
      "Learn phrases, not isolated words — 'How much is it?' is more useful than 'much' alone.",
      "Consume English daily: series with subtitles, songs, podcasts. Exposure is your biggest advantage with this language.",
      "Don't obsess over articles (a/an/the) early; natives understand you without them. Add them gradually.",
      "Record yourself reading a lesson's phrases and compare with the audio button.",
    ],
    lessons: englishLessons,
  },
  {
    slug: "mandarin",
    name: "Mandarin Chinese",
    nativeName: "中文",
    locale: "zh-CN",
    scriptSample: "你好世界",
    scriptLabel: "Simplified hanzi characters",
    accent: "#d97706",
    accentSoft: "#fdf3e3",
    tagline: "Tones, characters, and grammar so simple it feels like a trick.",
    overview:
      "Mandarin is the most spoken first language on Earth, with around 940 million native speakers, and is the official language of China and Taiwan. Its grammar is refreshingly lean — no verb conjugations, no plurals, no articles — but every syllable carries a tone that changes meaning, and reading means learning characters instead of an alphabet.",
    speakers: "~940 million native speakers",
    difficulty: "Hard for English speakers",
    difficultyNote:
      "Like Japanese, Mandarin sits in the Foreign Service Institute's hardest category for English speakers, mainly due to tones and characters. Spoken basics, however, arrive fast because sentences are built from unchanging blocks.",
    writingSystem: [
      "Hanzi (汉字) — each character is one syllable and usually one unit of meaning: 水 (shuǐ, water), 人 (rén, person).",
      "Simplified characters are used in mainland China and Singapore; traditional characters in Taiwan and Hong Kong. Lingora teaches simplified.",
      "About 3,000 characters cover the vast majority of everyday reading; the first 500 already unlock signs, menus, and simple messages.",
      "Pinyin writes Mandarin sounds in Latin letters with tone marks (nǐ hǎo). Lingora shows pinyin under every word so you can speak before you can read characters.",
    ],
    pronunciation: [
      "Four tones plus a neutral tone: mā (mother), má (hemp), mǎ (horse), mà (scold). Tone is part of the word, not decoration.",
      "Some sounds don't exist in English: x (like 'sh' with a smile), q (like 'ch' with a smile), zh/ch/sh with the tongue curled back.",
      "Syllables are short and mostly end in a vowel, -n, or -ng. There are no consonant clusters.",
      "Train your ear early: minimal pairs like 买 (mǎi, buy) vs 卖 (mài, sell) differ only by tone.",
    ],
    studyTips: [
      "Never learn a word without its tone — say the tone out loud every single time.",
      "Learn characters through their components (radicals): 氵means water, so 河 (river) and 湖 (lake) start making sense.",
      "Measure words are mandatory with numbers: 一个人 (one person), 一杯茶 (one cup of tea). Learn them attached to nouns.",
      "Type in pinyin on your phone — it reinforces pronunciation and character recognition at the same time.",
    ],
    lessons: mandarinLessons,
  },
  {
    slug: "italian",
    name: "Italian",
    nativeName: "Italiano",
    locale: "it-IT",
    scriptSample: "Ciao!",
    scriptLabel: "Latin alphabet, 21 core letters",
    accent: "#059669",
    accentSoft: "#e6f5ef",
    tagline: "Pronounced exactly as written — the friendliest start in Europe.",
    overview:
      "Italian is spoken by about 65 million people, mostly in Italy, and is the closest major language to Latin. For English speakers it is one of the fastest languages to get conversational in: spelling is almost perfectly phonetic, vocabulary overlaps heavily with English through Latin roots, and Italians are famously encouraging when you try. The main work is verb conjugations and noun gender.",
    speakers: "~65 million speakers",
    difficulty: "Easier for English speakers",
    difficultyNote:
      "The Foreign Service Institute rates Italian among the easiest languages for English speakers. Expect basic conversations within months; the subjunctive mood is the famous later boss fight.",
    writingSystem: [
      "21 core letters; j, k, w, x, y appear only in foreign words.",
      "Spelling is phonetic: what you see is what you say. Double consonants are held longer (notte, 'night').",
      "Accents mark stressed final vowels: città (city), caffè (coffee), perché (why/because).",
      "Every noun is masculine or feminine, and articles and adjectives agree: il libro rosso (the red book), la casa rossa (the red house).",
    ],
    pronunciation: [
      "Five clean vowels (a, e, i, o, u) — every letter is pronounced, including final vowels.",
      "C and G soften before e/i: ciao ('chow'), gelato ('jeh-LAH-toh'); hard before a/o/u: casa ('KAH-zah').",
      "Double consonants are pronounced longer and can change meaning: pala (shovel) vs palla (ball).",
      "The rolled R takes practice; a tapped R is perfectly understood meanwhile.",
    ],
    studyTips: [
      "Always learn nouns with their article (il/la) — gender is impossible to guess reliably later.",
      "Master essere (to be) and avere (to have) first; they build most other tenses.",
      "Use formal Lei with strangers and elders, tu with friends — Italians notice and appreciate the effort.",
      "Sing along to Italian music; the phonetic spelling makes lyrics a pronunciation cheat code.",
    ],
    lessons: italianLessons,
  },
];

export function getLanguage(slug: string): Language | undefined {
  return LANGUAGES.find((lang) => lang.slug === slug);
}

export function isLangSlug(slug: string): slug is LangSlug {
  return LANGUAGES.some((lang) => lang.slug === slug);
}

export const TOTAL_LESSONS = LANGUAGES.reduce((n, l) => n + l.lessons.length, 0);
export const TOTAL_VOCAB = LANGUAGES.reduce(
  (n, l) => n + l.lessons.reduce((m, lesson) => m + lesson.vocab.length, 0),
  0,
);
export const TOTAL_PHRASES = LANGUAGES.reduce(
  (n, l) => n + l.lessons.reduce((m, lesson) => m + lesson.phrases.length, 0),
  0,
);
