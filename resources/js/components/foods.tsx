import type { ReactNode } from 'react';

import type { FoodName } from '@/lib/stickers';

const LEAF = '#3f9d3a';
const LEAF_DARK = '#2f7d2d';

/** Drawn on the same 120 by 120 sheet as the animals. */
export const FOODS: Record<FoodName, ReactNode> = {
    pisang: (
        <>
            <path d="M88 8c6-2 12 0 13 5l3 14-13 3-7-14c-1-4 0-7 4-8Z" fill="#7a4a2b" />
            <path
                d="M88 24c10 30-8 58-38 62-14 2-26-1-34-6-4-3-7 1-5 6 10 20 34 28 58 20 32-10 46-46 35-84Z"
                fill="#f5b81a"
            />
            <path d="M90 28C92 62 66 92 22 88c12 10 32 12 48 5 26-11 36-40 29-68Z" fill="#ffd640" />
            <path d="M12 80c-3 3-3 8 0 10l8-2Z" fill="#7a4a2b" />
        </>
    ),
    apel: (
        <>
            <path
                d="M60 36c-12-12-46-8-46 28 0 28 20 50 34 50 6 0 8-3 12-3s6 3 12 3c14 0 34-22 34-50 0-36-34-40-46-28Z"
                fill="#e8402c"
            />
            <path d="M84 30c16 4 22 18 22 34 0 28-20 50-34 50-4 0-6-1-8-2 26-14 36-46 20-82Z" fill="#c02d1c" />
            <path d="M60 38c0-12 2-20 8-28" stroke="#7a4a2b" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M68 22c6-14 22-16 34-10-6 12-20 18-34 10Z" fill={LEAF} />
            <path
                d="M28 62c0-10 5-17 12-20"
                stroke="#fff"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                opacity=".75"
            />
        </>
    ),
    stroberi: (
        <>
            <path d="M60 28c22-10 48 2 46 28-2 26-28 58-46 60C42 114 16 82 14 56 12 30 38 18 60 28Z" fill="#ec3b4b" />
            <path d="M100 34c4 6 6 13 6 22-2 26-28 58-46 60-3 0-6-1-9-3 28-14 48-46 49-79Z" fill="#c92638" />
            <g fill="#ffe08a">
                <path d="M34 50c4 0 4 8 0 8s-4-8 0-8Zm26-2c4 0 4 8 0 8s-4-8 0-8Zm26 2c4 0 4 8 0 8s-4-8 0-8ZM46 68c4 0 4 8 0 8s-4-8 0-8Zm28 0c4 0 4 8 0 8s-4-8 0-8ZM34 76c4 0 4 8 0 8s-4-8 0-8Zm26 10c4 0 4 8 0 8s-4-8 0-8Zm24-10c4 0 4 8 0 8s-4-8 0-8Z" />
            </g>
            <path
                d="M60 30c-10 14-24 14-34 6 6-4 10-8 14-14-6 0-10-2-14-6 12-4 24-2 34 6 10-8 22-10 34-6-4 4-8 6-14 6 4 6 8 10 14 14-10 8-24 8-34-6Z"
                fill={LEAF}
            />
            <path d="M60 24c0-8 2-12 6-18" stroke={LEAF_DARK} strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
    ),
    wortel: (
        <>
            <path
                d="M58 40C42 28 34 14 40 4c12 2 20 14 22 30ZM62 38C54 20 60 6 70 2c10 10 6 26-2 38ZM66 42C74 24 88 16 100 20c-2 14-16 22-32 24Z"
                fill={LEAF}
            />
            <path d="M42 46c8-14 38-14 46 0 6 14-20 64-26 70-8-8-28-54-20-70Z" fill="#ff8a1f" />
            <path d="M78 40c4 1 8 3 10 6 6 14-20 64-26 70l-4-6c16-20 24-46 20-70Z" fill="#e86f0a" />
            <path d="M42 58h16m24 8H68M48 78h12m12 8H62" stroke="#b95305" strokeWidth="5" strokeLinecap="round" />
        </>
    ),
    jagung: (
        <>
            <path
                d="M54 20C50 8 42 6 36 4m24 14c0-8-2-12-4-16m10 18c2-8 8-12 14-14"
                stroke="#c9823a"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M60 12c18 0 26 24 26 50s-10 46-26 46-26-20-26-46 8-50 26-50Z" fill="#ffd23c" />
            <path
                d="M46 28h28M40 42h40M36 56h48M36 70h48M38 84h44M50 18v82M60 13v90M70 18v82"
                stroke="#eaa414"
                strokeWidth="3.500"
                strokeLinecap="round"
            />
            <path d="M58 116C30 116 14 90 18 50c22 12 38 34 40 66Z" fill={LEAF} />
            <path d="M58 116c30 2 48-22 46-62-24 10-42 30-46 62Z" fill="#57b24c" />
            <path
                d="M58 114C52 92 42 76 30 66m28 48c6-20 16-34 30-46"
                stroke={LEAF_DARK}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
        </>
    ),
    tomat: (
        <>
            <path d="M60 30c30-10 52 8 50 40-2 28-24 44-50 44S12 98 10 70C8 38 30 20 60 30Z" fill="#e63a2a" />
            <path d="M96 34c10 8 15 20 14 36-2 28-24 44-50 44-7 0-14-1-20-3 36-6 60-36 56-77Z" fill="#c22a1c" />
            <path
                d="M60 34 38 46l4-14-20-6 22-6-4-12 20 12 18-12-2 12 22 6-20 6 6 14Z"
                fill={LEAF}
                strokeLinejoin="round"
            />
            <path d="M60 26V8" stroke={LEAF_DARK} strokeWidth="7" strokeLinecap="round" />
            <path
                d="M24 72c0-10 3-16 8-20"
                stroke="#fff"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                opacity=".7"
            />
        </>
    ),
    roti: (
        <>
            <path d="M22 54C4 48 4 18 32 18h56c28 0 28 30 10 36v46c0 5-3 8-8 8H30c-5 0-8-3-8-8Z" fill="#b8702f" />
            <path d="M30 50C16 46 16 27 34 27h52c18 0 18 19 4 23v46c0 2-1 3-3 3H33c-2 0-3-1-3-3Z" fill="#fbe3b4" />
            <g fill="#ebc582">
                <circle cx="44" cy="44" r="5" />
                <circle cx="70" cy="40" r="3.500" />
                <circle cx="58" cy="58" r="4" />
                <circle cx="78" cy="62" r="6" />
                <circle cx="42" cy="72" r="6" />
                <circle cx="62" cy="80" r="5" />
                <circle cx="80" cy="86" r="3.500" />
                <circle cx="44" cy="90" r="3" />
            </g>
        </>
    ),
    madu: (
        <>
            <path
                d="M24 40h72c10 14 14 26 12 40-2 20-14 34-24 34H36c-10 0-22-14-24-34-2-14 2-26 12-40Z"
                fill="#ffb01f"
            />
            <path d="M90 40h6c10 14 14 26 12 40-2 20-14 34-24 34H70c18-18 26-44 20-74Z" fill="#e8900c" />
            <path d="M22 22h76c4 0 6 3 6 6v8c0 4-2 6-6 6H22c-4 0-6-2-6-6v-8c0-3 2-6 6-6Z" fill="#8a5a3b" />
            <path d="M30 40c0 12 10 14 10 4 0-2 6-2 6 0 0 16 12 18 12 2v-6Z" fill="#ffd873" />
            <path d="M42 66h36v28H42Z" fill="#fff" />
            <ellipse cx="60" cy="81" rx="10" ry="7" fill="#ffc933" />
            <path d="M56 75v12m7-12v12" stroke="#14284b" strokeWidth="3" />
            <path d="M54 74c-5-6-1-9 4-3m6 0c5-6 9-3 4 3" fill="#cfe9f7" stroke="#14284b" strokeWidth="1.500" />
        </>
    ),
    tahu: (
        <>
            <ellipse cx="60" cy="96" rx="56" ry="17" fill="#2f7fb5" />
            <ellipse cx="60" cy="91" rx="56" ry="17" fill="#e6f3fa" />
            <path d="M10 62 38 52l26 9v28l-28 8-26-9Z" fill="#f4e6c0" />
            <path d="m10 62 28-10 26 9-28 9Z" fill="#fffaea" />
            <path d="M36 70v27l28-8V61Z" fill="#e4cf9a" />
            <path d="m62 66 26-9 24 8v24l-26 8-24-8Z" fill="#f4e6c0" />
            <path d="m62 66 26-9 24 8-26 9Z" fill="#fffaea" />
            <path d="M86 74v23l26-8V65Z" fill="#e4cf9a" />
            <path d="m34 32 26-9 26 9v24l-26 9-26-9Z" fill="#f4e6c0" />
            <path d="m34 32 26-9 26 9-26 9Z" fill="#fffaea" />
            <path d="M60 41v24l26-9V32Z" fill="#e4cf9a" />
            <path d="M52 30c4-8 12-10 18-8-2 8-10 12-18 8Z" fill={LEAF} />
        </>
    ),
    kelapa: (
        <>
            <circle cx="50" cy="52" r="42" fill="#7a4a2b" />
            <path d="M80 23a42 42 0 0 1-54 64c28 2 54-26 54-64Z" fill="#5f3820" />
            <g fill="#3d2313">
                <circle cx="36" cy="38" r="5" />
                <circle cx="54" cy="32" r="5" />
                <circle cx="49" cy="49" r="5" />
            </g>
            <path
                d="M22 62c2 8 6 13 12 17M18 46c0 3 0 5 1 8"
                stroke="#a87449"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M36 74c6-10 72-16 80 0 2 24-16 42-40 42S36 98 36 74Z" fill="#7a4a2b" />
            <ellipse cx="76" cy="75" rx="40" ry="16" fill="#fff" />
            <ellipse cx="76" cy="77" rx="30" ry="10" fill="#d9ecf2" />
        </>
    ),
    nanas: (
        <>
            <path
                d="M58 46C40 42 28 30 24 14c14 2 24 10 30 20-4-14-2-26 6-34 8 8 10 20 6 34 6-10 16-18 30-20-4 16-16 28-34 32Z"
                fill={LEAF}
            />
            <path d="M60 46c-6-10-8-22 0-38 8 16 6 28 0 38Z" fill="#6cc05f" />
            <path d="M60 40c22 0 34 16 34 38 0 24-14 40-34 40S26 102 26 78c0-22 12-38 34-38Z" fill="#f7b32b" />
            <path
                d="m36 50 50 54M28 66l42 50M54 41l39 42M84 50 34 104M92 66l-42 50M66 41 27 83"
                stroke="#c97f0e"
                strokeWidth="4"
                strokeLinecap="round"
            />
        </>
    ),
    semangka: (
        <>
            <path d="M4 40h112c0 38-24 66-56 66S4 78 4 40Z" fill="#2f8f3f" />
            <path d="M12 40h96c0 32-20 57-48 57S12 72 12 40Z" fill="#d9f2b4" />
            <path d="M20 40h80c0 27-16 48-40 48S20 67 20 40Z" fill="#f0485a" />
            <path
                d="M40 52c4 2 3 10-1 10s-3-8 1-10Zm20 0c4 2 3 10-1 10s-3-8 1-10Zm20 0c4 2 3 10-1 10s-3-8 1-10ZM50 68c4 2 3 10-1 10s-3-8 1-10Zm20 0c4 2 3 10-1 10s-3-8 1-10Z"
                fill="#14284b"
            />
        </>
    ),
};
