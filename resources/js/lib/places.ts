import type { TopicSlug } from '@/types';

export type PlaceName = 'pulau' | 'padang' | 'hutan' | 'laut' | 'malam';

interface Place {
    place: PlaceName;
    name: string;
    sky: string;
}

/** Each topic lives in one place. Its three stickers are animals that belong there. */
export const PLACES: Record<TopicSlug, Place> = {
    menghitung: { place: 'pulau', name: 'Tiga pulau', sky: 'var(--color-pulau)' },
    membandingkan: { place: 'padang', name: 'Padang rumput', sky: 'var(--color-padang)' },
    menambah: { place: 'hutan', name: 'Hutan', sky: 'var(--color-hutan)' },
    mengurangi: { place: 'laut', name: 'Laut', sky: 'var(--color-laut)' },
    'bentuk-pola': { place: 'malam', name: 'Hutan malam', sky: 'var(--color-malam)' },
};
