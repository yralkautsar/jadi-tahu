import type { AnimalName } from '@/lib/stickers';

const GROUND = {
    rumput: ['#7cc65f', '#4f9e43'],
    es: ['#ffffff', '#9fd0ea'],
    pasir: ['#f3d48a', '#cf9d4b'],
    tanah: ['#e2a443', '#b97a2b'],
    karang: ['#ffb08a', '#e07a5c'],
    malam: ['#7468bd', '#51469a'],
} as const;

/** What each animal stands on. The islands differ, because a penguin and a komodo do not share a coast. */
const FOOTING: Record<AnimalName, keyof typeof GROUND> = {
    kapibara: 'rumput',
    penguin: 'es',
    komodo: 'pasir',
    gajah: 'tanah',
    jerapah: 'tanah',
    zebra: 'tanah',
    orang_utan: 'rumput',
    kupu_kupu: 'rumput',
    bunglon: 'rumput',
    gurita: 'karang',
    penyu: 'karang',
    paus_biru: 'karang',
    burung_hantu: 'malam',
    kelelawar: 'malam',
    landak: 'malam',
};

/** Swimmers and fliers hover above their spot. */
export const HOVERS: ReadonlySet<AnimalName> = new Set(['kupu_kupu', 'penyu', 'paus_biru', 'kelelawar']);

export function Mound({ animal, className }: { animal: AnimalName; className?: string }) {
    const [top, side] = GROUND[FOOTING[animal]];

    return (
        <svg viewBox="0 0 240 84" aria-hidden="true" className={className}>
            <path d="M4 38c0 26 40 44 116 44s116-18 116-44Z" fill={side} />
            <ellipse cx="120" cy="36" rx="116" ry="34" fill={top} />
        </svg>
    );
}
