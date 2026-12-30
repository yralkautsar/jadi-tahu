import type { ReactNode } from 'react';

import { ANIMALS } from '@/components/animals';
import type { ItemName, ObjectName, ShapeName } from '@/types';

const INK = '#14284b';

export const ITEMS: Record<ItemName, ReactNode> = {
    apel: (
        <>
            <path
                d="M32 18c-6-6-22-4-22 14 0 14 10 26 16 26 3 0 4-1 6-1s3 1 6 1c6 0 16-12 16-26 0-18-16-20-22-14Z"
                fill="#e8402c"
            />
            <path d="M32 18c0-5 1-9 4-13" stroke="#7a4a2b" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M36 11c3-6 10-7 15-5-2 5-8 9-15 5Z" fill="#3f9d3a" />
            <path d="M17 30c0-4 2-7 5-8" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
        </>
    ),
    jeruk: (
        <>
            <circle cx="32" cy="35" r="24" fill="#ff9416" />
            <path d="M32 12c4-6 11-7 16-4-3 6-10 8-16 4Z" fill="#3f9d3a" />
            <circle cx="32" cy="15" r="3" fill="#7a4a2b" />
            <path
                d="M16 34c0-5 3-9 7-11"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                opacity=".7"
            />
        </>
    ),
    telur: (
        <>
            <path d="M32 6c11 0 20 18 20 31S43 59 32 59 12 50 12 37 21 6 32 6Z" fill="#f3c9a0" />
            <path
                d="M21 34c1-7 4-12 7-15"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                opacity=".75"
            />
        </>
    ),
    donat: (
        <>
            <circle cx="32" cy="32" r="26" fill="#c98544" />
            <path
                d="M32 9c13 0 23 10 23 22 0 5-4 6-7 4-3-3-6 0-7 4-2 5-7 4-9 1-3-4-7-2-9 1-3 4-7 1-8-3-1-3-6-1-6-6C9 19 19 9 32 9Z"
                fill="#f0609a"
            />
            <circle cx="32" cy="31" r="8" fill="#fff" />
            <path
                d="m18 23 4 2m8-11 4 1m11 6-3 3m-26 8 4-1m27-2 4 2"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
            />
        </>
    ),
    ikan: (
        <>
            <path d="M44 32 60 18v28L44 32Z" fill="#1c7fc0" />
            <ellipse cx="28" cy="32" rx="24" ry="16" fill="#35a4e6" />
            <path d="M26 17c4-7 11-8 15-7-1 6-4 10-8 12Z" fill="#1c7fc0" />
            <circle cx="15" cy="28" r="4" fill="#fff" />
            <circle cx="14.500" cy="28" r="2" fill={INK} />
            <path d="M24 24c4 5 4 11 0 16" stroke="#1c7fc0" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
    ),
    bebek: (
        <>
            <path d="M8 38c7 3 13 2 17-3l18-1c6 0 11-2 15-6 2 16-8 28-25 28C18 56 9 49 8 38Z" fill="#ffcf24" />
            <circle cx="23" cy="22" r="14" fill="#ffcf24" />
            <path d="M11 21c-5 0-8 2-9 5 4 3 9 3 13 1Z" fill="#f07818" />
            <circle cx="20" cy="18" r="2.500" fill={INK} />
            <path d="M28 42c6 5 14 4 18-2" stroke="#d99d00" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
    ),
    kucing: (
        <>
            <path d="M10 8 25 18h14L54 8v28c0 13-10 21-22 21S10 49 10 36V8Z" fill="#8b93a3" />
            <path d="m15 17 7 4-7 6Zm34 0-7 4 7 6Z" fill="#f7a8b8" />
            <circle cx="22" cy="34" r="3.500" fill={INK} />
            <circle cx="42" cy="34" r="3.500" fill={INK} />
            <path d="m29 40 3 3 3-3Z" fill="#f7a8b8" stroke="#f7a8b8" strokeWidth="2" strokeLinejoin="round" />
            <path
                d="M32 43c-1 4-5 5-8 3m8-3c1 4 5 5 8 3"
                stroke={INK}
                strokeWidth="2.500"
                strokeLinecap="round"
                fill="none"
            />
        </>
    ),
    kapibara: (
        <svg width="64" height="64" viewBox="0 8 120 108">
            {ANIMALS.kapibara}
        </svg>
    ),
    balon: (
        <>
            <path d="M32 46c-3 6 4 8 0 16" stroke={INK} strokeWidth="2.500" strokeLinecap="round" fill="none" />
            <path d="M32 3c11 0 19 9 19 20S41 44 32 44 13 34 13 23 21 3 32 3Z" fill="#e8402c" />
            <path d="m27 48 5-5 5 5Z" fill="#e8402c" />
            <path
                d="M21 24c0-6 3-10 7-12"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                opacity=".7"
            />
        </>
    ),
    bola: <Ball color="#e8402c" />,
    bola_biru: <Ball color="#1c7fc0" />,
    wortel: (
        <>
            <path
                d="M30 20C24 6 18 6 14 8c1 5 5 10 13 14Zm4 0C32 8 36 3 40 2c4 4 3 11-3 18Zm3 3c6-10 13-11 17-8-1 6-7 9-15 10Z"
                fill="#3f9d3a"
            />
            <path d="M22 22c6-6 20-4 21 5 0 9-14 31-20 34-4-4-9-28-1-39Z" fill="#ff8a1f" />
            <path d="M20 34h8m7 5h-7m-7 8h6" stroke="#c95d06" strokeWidth="3" strokeLinecap="round" />
        </>
    ),
    kelereng: (
        <>
            <circle cx="32" cy="32" r="25" fill="#2f9e8f" />
            <path d="M14 42c6-20 22-26 40-22-6 18-20 28-40 22Z" fill="#ffe08a" />
            <path d="M24 40c4-10 12-16 24-18-5 11-13 18-24 18Z" fill="#e8402c" />
            <circle cx="22" cy="20" r="5" fill="#fff" opacity=".85" />
        </>
    ),
};

function Ball({ color }: { color: string }) {
    return (
        <>
            <circle cx="32" cy="32" r="26" fill={color} />
            <path
                d="M6 32a26 26 0 0 1 1-7c14 9 36 9 50 0a26 26 0 0 1 1 7c0 3 0 5-1 7-14 9-36 9-50 0a26 26 0 0 1-1-7Z"
                fill="#fff"
            />
            <path d="M18 16c2-3 5-4 8-5" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
        </>
    );
}

export const ITEM_WORDS: Record<ItemName, string> = {
    apel: 'apel',
    jeruk: 'jeruk',
    telur: 'telur',
    donat: 'donat',
    ikan: 'ikan',
    bebek: 'bebek',
    kucing: 'kucing',
    kapibara: 'kapibara',
    balon: 'balon',
    bola: 'bola merah',
    bola_biru: 'bola biru',
    wortel: 'wortel',
    kelereng: 'kelereng',
};

export function ItemArt({ item, className }: { item: ItemName; className?: string }) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
            {ITEMS[item]}
        </svg>
    );
}

export const SHAPE_WORDS: Record<ShapeName, string> = {
    lingkaran: 'lingkaran',
    segitiga: 'segitiga',
    persegi: 'persegi',
    persegi_panjang: 'persegi panjang',
    segi_lima: 'segi lima',
    bintang: 'bintang',
    oval: 'oval',
};

export const SHAPE_COLORS = ['#e8402c', '#1c7fc0', '#ffb300', '#2f9e4f'];
export const COLOR_WORDS = ['merah', 'biru', 'kuning', 'hijau'];

const SHAPES: Record<ShapeName, ReactNode> = {
    lingkaran: <circle cx="32" cy="32" r="26" />,
    segitiga: <path d="M32 7 59 55H5Z" />,
    persegi: <path d="M8 8h48v48H8Z" />,
    persegi_panjang: <path d="M3 17h58v30H3Z" />,
    segi_lima: <path d="m32 5 28 20-11 33H15L4 25Z" />,
    bintang: <path d="m32 4 8.500 18.500 20 2.500-15 13.500 4 20L32 48.500 14.500 58.500l4-20-15-13.500 20-2.500Z" />,
    oval: <ellipse cx="32" cy="32" rx="29" ry="18" />,
};

export function ShapeArt({ shape, color, className }: { shape: ShapeName; color: number; className?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            className={className}
            fill={SHAPE_COLORS[color % SHAPE_COLORS.length]}
            stroke={INK}
            strokeWidth="2.500"
            strokeLinejoin="round"
        >
            {SHAPES[shape]}
        </svg>
    );
}

const OBJECTS: Record<ObjectName, ReactNode> = {
    jam: (
        <>
            <circle cx="60" cy="60" r="54" fill="#e8402c" />
            <circle cx="60" cy="60" r="44" fill="#fff" />
            <path d="M60 24v6m0 60v6M24 60h6m60 0h6" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M60 60V36m0 24 17 10" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <circle cx="60" cy="60" r="5" fill={INK} />
        </>
    ),
    roda: (
        <>
            <circle cx="60" cy="60" r="54" fill={INK} />
            <circle cx="60" cy="60" r="38" fill="#cfd8e3" />
            <path d="M60 22v76M22 60h76M33 33l54 54m0-54L33 87" stroke="#7d8ca0" strokeWidth="5" />
            <circle cx="60" cy="60" r="11" fill={INK} />
        </>
    ),
    pizza: (
        <>
            <path d="M8 20h104L60 114Z" fill="#c98544" stroke="#c98544" strokeWidth="6" strokeLinejoin="round" />
            <path d="M18 31h84L60 107Z" fill="#ffd257" />
            <circle cx="44" cy="46" r="8" fill="#d63a28" />
            <circle cx="75" cy="48" r="8" fill="#d63a28" />
            <circle cx="59" cy="74" r="8" fill="#d63a28" />
        </>
    ),
    tenda: (
        <>
            <path d="M60 10 114 108H6Z" fill="#ff8a1f" stroke="#ff8a1f" strokeWidth="5" strokeLinejoin="round" />
            <path d="M60 46 84 108H36Z" fill={INK} />
        </>
    ),
    ubin: (
        <>
            <path d="M8 8h104v104H8Z" fill="#5bb8f0" stroke={INK} strokeWidth="4" />
            <path d="M60 24 96 60 60 96 24 60Z" fill="#fff" />
            <circle cx="60" cy="60" r="13" fill="#ffc933" />
        </>
    ),
    pintu: (
        <>
            <path d="M28 4h64v112H28Z" fill="#a8652f" stroke={INK} strokeWidth="4" />
            <path d="M40 18h40v34H40Zm0 48h40v36H40Z" fill="#c98a4f" />
            <circle cx="84" cy="62" r="5" fill="#ffc933" />
        </>
    ),
    cermin: (
        <>
            <ellipse cx="60" cy="60" rx="38" ry="55" fill="#d99a2b" stroke={INK} strokeWidth="4" />
            <ellipse cx="60" cy="60" rx="28" ry="45" fill="#cdeaf6" />
            <path d="m46 60 22-26M52 78l26-31" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </>
    ),
};

export function ObjectArt({ name, className }: { name: ObjectName; className?: string }) {
    return (
        <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
            {OBJECTS[name]}
        </svg>
    );
}
