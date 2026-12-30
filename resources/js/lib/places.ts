import type { TopicSlug } from '@/types';

export type SubjectSlug = 'matematika' | 'bahasa-inggris';

export type PlaceName =
    | 'pulau'
    | 'padang'
    | 'hutan'
    | 'laut'
    | 'malam'
    | 'kebun'
    | 'dapur'
    | 'kedai'
    | 'ladang'
    | 'pantai';

/** Every subject has its own kind of sticker. */
export const SUBJECTS: Record<SubjectSlug, { title: string; stickers: 'hewan' | 'makanan' }> = {
    matematika: { title: 'Matematika', stickers: 'hewan' },
    'bahasa-inggris': { title: 'Bahasa Inggris', stickers: 'makanan' },
};

interface Place {
    subject: SubjectSlug;
    /** What an English title means. */
    meaning?: string;
    place: PlaceName;
    name: string;
    sky: string;
}

/** Each topic lives in one place. Its three stickers belong there. */
export const PLACES: Record<TopicSlug, Place> = {
    menghitung: { subject: 'matematika', place: 'pulau', name: 'Tiga pulau', sky: 'var(--color-pulau)' },
    membandingkan: { subject: 'matematika', place: 'padang', name: 'Padang rumput', sky: 'var(--color-padang)' },
    menambah: { subject: 'matematika', place: 'hutan', name: 'Hutan', sky: 'var(--color-hutan)' },
    mengurangi: { subject: 'matematika', place: 'laut', name: 'Laut', sky: 'var(--color-laut)' },
    'bentuk-pola': { subject: 'matematika', place: 'malam', name: 'Hutan malam', sky: 'var(--color-malam)' },
    describing: {
        subject: 'bahasa-inggris',
        meaning: 'Ciri-ciri hewan',
        place: 'kebun',
        name: 'Kebun buah',
        sky: 'var(--color-kebun)',
    },
    introductions: {
        subject: 'bahasa-inggris',
        meaning: 'Perkenalan',
        place: 'dapur',
        name: 'Dapur',
        sky: 'var(--color-dapur)',
    },
    greetings: {
        subject: 'bahasa-inggris',
        meaning: 'Salam',
        place: 'kedai',
        name: 'Kedai',
        sky: 'var(--color-kedai)',
    },
    shapes: {
        subject: 'bahasa-inggris',
        meaning: 'Bentuk',
        place: 'ladang',
        name: 'Kebun sayur',
        sky: 'var(--color-ladang)',
    },
    family: {
        subject: 'bahasa-inggris',
        meaning: 'Keluarga',
        place: 'pantai',
        name: 'Pantai',
        sky: 'var(--color-pantai)',
    },
    animals: {
        subject: 'bahasa-inggris',
        meaning: 'Hewan',
        place: 'kebun',
        name: 'Kebun buah',
        sky: 'var(--color-kebun)',
    },
    colors: {
        subject: 'bahasa-inggris',
        meaning: 'Warna',
        place: 'ladang',
        name: 'Kebun sayur',
        sky: 'var(--color-ladang)',
    },
    numbers: {
        subject: 'bahasa-inggris',
        meaning: 'Angka',
        place: 'dapur',
        name: 'Dapur',
        sky: 'var(--color-dapur)',
    },
    'describing-animals': {
        subject: 'bahasa-inggris',
        meaning: 'Ciri-ciri hewan',
        place: 'pantai',
        name: 'Pantai',
        sky: 'var(--color-pantai)',
    },
};
