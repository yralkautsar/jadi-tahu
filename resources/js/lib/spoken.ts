import type { Question } from '@/types';
import { type Sticker, STICKERS } from './stickers.ts';

export const GREETING = 'Halo! Mau cari tahu apa?';
export const WHO_PLAYS = 'Siapa yang main?';
export const NOT_YET = 'Belum pas.';
export const MEET = 'Kenalan dulu. Sentuh gambarnya, lalu tirukan suaranya.';

const ENGLISH_NUMBERS = 'one two three four five six seven eight nine ten eleven twelve'.split(' ');

/** Marks a text as English, so it gets the English recording and the English voice of the device. */
export function english(text: string): string {
    return `en:${text}`;
}

/** The numbers a child hears while touching or moving things one by one. */
export function countAloud(value: number, inEnglish: boolean): string {
    const word = ENGLISH_NUMBERS[value - 1];

    return inEnglish && word ? english(word) : String(value);
}

export function questionTexts({ prompt, listen }: Question): string[] {
    return listen ? [prompt, english(listen)] : [prompt];
}

export function topicTexts(title: string, meaning?: string): string[] {
    return meaning ? [english(title), meaning] : [title];
}

/** A food has an English name, an animal an Indonesian one. */
export function stickerTexts({ name, meaning, fact }: Sticker): string[] {
    return meaning ? [english(name), fact] : [`${name}. ${fact}`];
}

export function guessSticker({ meaning }: Sticker): string {
    return meaning ? 'Kamu dapat stiker! Makanan apa ini?' : 'Kamu dapat stiker! Hewan apa ini?';
}

export function describeTask({ name, meaning }: Sticker): string {
    return meaning
        ? `Giliranmu! Ceritakan ciri-ciri ${meaning.toLowerCase()}. Apa warnanya, bentuknya, dan rasanya?`
        : `Giliranmu! Ceritakan ciri-ciri ${name.toLowerCase()}. Lihat badannya, warnanya, dan kepalanya.`;
}

const TITLES: [string, string?][] = [
    ['Matematika'],
    ['Bahasa Inggris'],
    ['Menghitung'],
    ['Membandingkan'],
    ['Menambah'],
    ['Mengurangi'],
    ['Bentuk dan Pola'],
    ['Animals', 'Hewan'],
    ['Colors', 'Warna'],
    ['Numbers', 'Angka'],
    ['Describing Animals', 'Ciri-ciri hewan'],
];

/** Everything the pages say themselves. The questions add their own sentences in src/quiz. */
export function pageTexts(): string[] {
    return [
        GREETING,
        WHO_PLAYS,
        NOT_YET,
        MEET,
        ...TITLES.flatMap(([title, meaning]) => topicTexts(title, meaning)),
        ...Array.from({ length: 30 }, (_, index) => String(index + 1)),
        ...ENGLISH_NUMBERS.map(english),
        ...Object.values(STICKERS)
            .flat()
            .flatMap((sticker) => [...stickerTexts(sticker), guessSticker(sticker), describeTask(sticker)]),
    ];
}
