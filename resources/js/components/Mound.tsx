import type { StickerPicture } from '@/lib/stickers';

const GROUND = {
    rumput: ['#7cc65f', '#4f9e43'],
    es: ['#ffffff', '#9fd0ea'],
    pasir: ['#f3d48a', '#cf9d4b'],
    tanah: ['#e2a443', '#b97a2b'],
    karang: ['#ffb08a', '#e07a5c'],
    malam: ['#7468bd', '#51469a'],
    ladang: ['#a8703f', '#7d4f29'],
    talenan: ['#d99a5b', '#a96f35'],
    meja: ['#ff9fb8', '#d9688a'],
} as const;

/** What each sticker stands on. The islands differ, because a penguin and a komodo do not share a coast. */
const FOOTING: Record<StickerPicture, keyof typeof GROUND> = {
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
    pisang: 'rumput',
    apel: 'rumput',
    stroberi: 'rumput',
    wortel: 'ladang',
    jagung: 'ladang',
    tomat: 'ladang',
    roti: 'talenan',
    madu: 'talenan',
    tahu: 'talenan',
    kelapa: 'pasir',
    nanas: 'pasir',
    semangka: 'pasir',
    mangga: 'rumput',
    alpukat: 'rumput',
    anggur: 'rumput',
    nasi: 'talenan',
    telur: 'talenan',
    keju: 'talenan',
    es_krim: 'meja',
    cokelat: 'meja',
    popcorn: 'meja',
    kentang: 'ladang',
    cabai: 'ladang',
    kacang_tanah: 'ladang',
    durian: 'pasir',
    buah_naga: 'pasir',
    pepaya: 'pasir',
};

/** Swimmers and fliers hover above their spot. */
export const HOVERS: ReadonlySet<StickerPicture> = new Set(['kupu_kupu', 'penyu', 'paus_biru', 'kelelawar']);

export function Mound({ picture, className }: { picture: StickerPicture; className?: string }) {
    const [top, side] = GROUND[FOOTING[picture]];

    return (
        <svg viewBox="0 0 240 84" aria-hidden="true" className={className}>
            <path d="M4 38c0 26 40 44 116 44s116-18 116-44Z" fill={side} />
            <ellipse cx="120" cy="36" rx="116" ry="34" fill={top} />
        </svg>
    );
}
