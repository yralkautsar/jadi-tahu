import { STICKERS } from './stickers.ts';

export const GREETING = 'Halo! Mau cari tahu apa?';
export const WHO_PLAYS = 'Siapa yang main?';
export const NOT_YET = 'Belum pas.';
export const NEW_STICKER = 'Kamu dapat stiker! Hewan apa ini?';

export function describeTask(animal: string): string {
    return `Giliranmu! Ceritakan ciri-ciri ${animal.toLowerCase()}. Lihat badannya, warnanya, dan kepalanya.`;
}

const TITLES = ['Menghitung', 'Membandingkan', 'Menambah', 'Mengurangi', 'Bentuk dan Pola'];

/** Everything the pages say themselves. The questions add their own sentences in src/quiz/bank.rs. */
export function pageTexts(): string[] {
    const stickers = Object.values(STICKERS).flat();

    return [
        GREETING,
        WHO_PLAYS,
        NOT_YET,
        NEW_STICKER,
        ...TITLES,
        ...Array.from({ length: 30 }, (_, index) => String(index + 1)),
        ...stickers.flatMap(({ name, fact }) => [`${name}. ${fact}`, describeTask(name)]),
    ];
}
