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
    mangga: (
        <>
            <path
                d="M74 14c30 6 42 34 34 60-8 28-36 42-64 36-24-5-36-24-30-42 5-14 18-16 28-26 10-9 16-31 32-28Z"
                fill="#ffb01f"
            />
            <path d="M88 20c20 11 27 33 20 54-8 28-36 42-64 36-6-1-11-3-15-6 42 2 70-34 59-84Z" fill="#f08a1c" />
            <path d="M42 42c10-9 16-31 32-28 10 2 18 6 24 13-20-4-36 4-56 15Z" fill="#ec6a3a" />
            <path d="M74 16c0-5 2-8 5-12" stroke="#7a4a2b" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M72 14C60 2 42 4 34 14c12 8 28 8 38 0Z" fill={LEAF} />
            <path
                d="M26 74c1-6 5-10 11-13"
                stroke="#fff"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                opacity=".7"
            />
        </>
    ),
    alpukat: (
        <>
            <path
                d="M60 4c16 0 22 14 26 32 4 14 18 24 18 44 0 22-20 36-44 36S16 102 16 80c0-20 14-30 18-44C38 18 44 4 60 4Z"
                fill="#2f6b34"
            />
            <path
                d="M60 13c10 0 14 11 18 27 4 14 17 24 17 40 0 17-16 27-35 27S25 97 25 80c0-16 13-26 17-40 4-16 8-27 18-27Z"
                fill="#a9cf5a"
            />
            <path
                d="M60 22c6 0 9 9 12 22 4 14 15 22 15 36 0 12-12 19-27 19s-27-7-27-19c0-14 11-22 15-36 3-13 6-22 12-22Z"
                fill="#eef2a8"
            />
            <circle cx="60" cy="76" r="18" fill="#8a5a3b" />
            <path d="M50 74c1-5 4-8 8-9" stroke="#c99a72" strokeWidth="5" strokeLinecap="round" fill="none" />
        </>
    ),
    anggur: (
        <>
            <path d="M60 30c0-10 2-18 8-26" stroke="#7a4a2b" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M60 24C48 6 26 8 18 20c8 4 8 12 16 14 10 3 20-2 26-10Z" fill={LEAF} />
            <g fill="#7d3fa8">
                <circle cx="32" cy="46" r="15" />
                <circle cx="60" cy="42" r="15" />
                <circle cx="88" cy="46" r="15" />
                <circle cx="46" cy="68" r="15" />
                <circle cx="74" cy="68" r="15" />
                <circle cx="60" cy="92" r="15" />
            </g>
            <g fill="none" stroke="#5f2b85" strokeWidth="3">
                <circle cx="32" cy="46" r="13.500" />
                <circle cx="60" cy="42" r="13.500" />
                <circle cx="88" cy="46" r="13.500" />
                <circle cx="46" cy="68" r="13.500" />
                <circle cx="74" cy="68" r="13.500" />
                <circle cx="60" cy="92" r="13.500" />
            </g>
            <path
                d="M27 41h.1M55 37h.1M83 41h.1M41 63h.1M69 63h.1M55 87h.1"
                stroke="#d9b3f0"
                strokeWidth="7"
                strokeLinecap="round"
            />
        </>
    ),
    nasi: (
        <>
            <path d="M22 54c0-22 16-38 38-38s38 16 38 38Z" fill="#fff" />
            <path d="M22 54c0-5 1-10 3-15 6 8 14 4 20 9 8 6 16-4 24 1 8 4 14-2 22-13 5 5 7 11 7 18Z" fill="#e3e9f0" />
            <path
                d="m44 30 5-3m12 0 6 1m9 9 5 3m-41 4 6-2m14-2 6 2"
                stroke="#cbd5e0"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <path d="M8 54h104c0 26-14 44-32 50H40C22 98 8 80 8 54Z" fill="#1c7fc0" />
            <path d="M12 68c30 8 66 8 96 0-1 5-3 9-5 13-28 6-58 6-86 0-2-4-4-8-5-13Z" fill="#fff" />
            <path d="M42 104h36v8H42Z" fill="#14609a" />
        </>
    ),
    telur: (
        <>
            <path d="M60 6c24 0 42 36 42 62 0 28-18 46-42 46S18 96 18 68C18 42 36 6 60 6Z" fill="#f0b98a" />
            <path d="M80 18c13 13 22 34 22 50 0 28-18 46-42 46-8 0-15-2-21-6 36-4 54-42 41-90Z" fill="#dd9c68" />
            <path
                d="M34 60c1-14 7-25 14-31"
                stroke="#fff"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                opacity=".75"
            />
        </>
    ),
    keju: (
        <>
            <path d="M6 58 78 20c18 4 32 18 36 38Z" fill="#ffe07a" />
            <path d="M6 58h108v42c0 3-2 5-5 5H11c-3 0-5-2-5-5Z" fill="#ffc423" />
            <g fill="#e09a12">
                <circle cx="32" cy="80" r="10" />
                <circle cx="66" cy="74" r="7" />
                <circle cx="92" cy="88" r="9" />
                <path d="M52 105a9 9 0 0 1 18 0ZM114 64v14a7 7 0 0 1 0-14Z" />
            </g>
            <ellipse cx="78" cy="40" rx="9" ry="5" fill="#f2bf3e" />
        </>
    ),
    es_krim: (
        <>
            <path d="M34 60h52L62 116c-1 2-3 2-4 0Z" fill="#e0a054" />
            <path
                d="m42 78 26 26M52 62l28 28M78 62 48 94M62 62 40 80"
                stroke="#b9782f"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <circle cx="42" cy="46" r="21" fill="#fff0c9" />
            <circle cx="78" cy="46" r="21" fill="#7a4a2b" />
            <circle cx="60" cy="27" r="22" fill="#ff8fb8" />
            <path
                d="M24 56c0-6 72-6 72 0 0 8-8 10-11 5-3 6-10 6-13 1-3 6-10 6-13 0-3 6-10 5-13-1-4 6-22 4-22-5Z"
                fill="#fff0c9"
            />
            <path
                d="M46 24c1-6 5-10 10-11"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                opacity=".8"
            />
            <circle cx="66" cy="7" r="6" fill="#e8402c" />
        </>
    ),
    cokelat: (
        <>
            <path d="M28 6h64c3 0 5 2 5 5v70H23V11c0-3 2-5 5-5Z" fill="#6b3b22" />
            <path d="M30 13h26v20H30Zm34 0h26v20H64ZM30 41h26v20H30Zm34 0h26v20H64Z" fill="#8a5232" />
            <path
                d="M30 13h26l-5 5H35v10l-5 5Zm34 0h26l-5 5H69v10l-5 5ZM30 41h26l-5 5H35v10l-5 5Zm34 0h26l-5 5H69v10l-5 5Z"
                fill="#a96b45"
            />
            <path d="m20 66 10 7 10-7 10 7 10-7 10 7 10-7 10 7 10-7v46c0 2-2 4-4 4H24c-2 0-4-2-4-4Z" fill="#e8402c" />
            <path d="M20 86h80v14H20Z" fill="#ffc933" />
        </>
    ),
    popcorn: (
        <>
            <g fill="#fff3cf">
                <circle cx="34" cy="38" r="14" />
                <circle cx="52" cy="24" r="15" />
                <circle cx="74" cy="26" r="15" />
                <circle cx="90" cy="40" r="13" />
                <circle cx="62" cy="42" r="16" />
            </g>
            <g fill="#ffd257">
                <circle cx="32" cy="40" r="5" />
                <circle cx="53" cy="22" r="5" />
                <circle cx="77" cy="25" r="5" />
                <circle cx="66" cy="40" r="5" />
                <circle cx="91" cy="41" r="4" />
            </g>
            <path d="M18 48h84l-12 64c0 2-2 4-4 4H34c-2 0-4-2-4-4Z" fill="#fff" />
            <path
                d="M18 48h14l8 68h-6c-2 0-4-2-4-4Zm28 0h12l1 68h-8Zm26 0h12l-6 68h-9Zm26 0h4l-12 64c0 2-2 4-4 4h-2Z"
                fill="#e8402c"
            />
        </>
    ),
    kentang: (
        <>
            <path d="M20 40c16-26 48-34 72-20 20 12 26 40 12 62-12 20-40 32-64 24C14 98 6 64 20 40Z" fill="#d9a566" />
            <path d="M100 26c14 14 16 38 4 56-12 20-40 32-64 24-6-2-11-5-15-9 42 6 80-26 75-71Z" fill="#bf8848" />
            <path
                d="M38 46c3 3 7 3 10 0m22-12c3 3 7 3 10 0M34 74c3 3 7 3 10 0m16-14c3 3 7 3 10 0m-4 24c3 3 7 3 10 0"
                stroke="#8f5f2c"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
            />
        </>
    ),
    cabai: (
        <>
            <path
                d="M70 26c20-4 34 10 32 30-4 34-44 60-84 58-4 0-5-5-1-6 26-8 34-26 38-46 3-18 4-33 15-36Z"
                fill="#e2281f"
            />
            <path d="M100 42c1 4 2 9 2 14-4 34-44 60-84 58h-2c44-6 78-34 84-72Z" fill="#b81a14" />
            <path d="M58 34c2-14 14-20 26-16 12 3 18 12 17 22-8-6-14-6-20-2-6-6-14-8-23-4Z" fill={LEAF} />
            <path d="M82 18c-2-8 2-12 10-14" stroke={LEAF_DARK} strokeWidth="7" strokeLinecap="round" fill="none" />
            <path
                d="M66 48c-1 12-4 22-9 31"
                stroke="#fff"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                opacity=".65"
            />
        </>
    ),
    kacang_tanah: (
        <>
            <path
                d="M74 8c22-6 42 10 38 32-3 16-16 18-20 28-5 12 0 24-14 38-16 16-46 12-56-8-9-20 2-40 20-46 12-4 16-8 18-20 2-12 4-21 14-24Z"
                fill="#dba765"
            />
            <path
                d="M108 22c4 5 5 11 4 18-3 16-16 18-20 28-5 12 0 24-14 38-13 13-34 13-47 3 22 0 37-13 41-35 4-24 30-22 36-52Z"
                fill="#c08a48"
            />
            <path
                d="M76 24c-2 6-1 12 2 17m18-15c-1 6-4 11-9 14M36 66c2 6 5 10 10 13m10-21c-1 6 0 11 4 15M34 88c5 4 10 6 16 6"
                stroke="#8f5f2c"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
            />
        </>
    ),
    durian: (
        <>
            <path d="M60 20V6" stroke="#7a4a2b" strokeWidth="9" strokeLinecap="round" />
            <path
                d="m60 12 8 9 11-6 4 11 13-1 0 12 12 4-4 11 10 8-8 9 6 11-11 5 2 12-12 1-3 11-11-3-7 9-10-6-10 6-7-9-11 3-3-11-12-1 2-12-11-5 6-11-8-9 10-8-4-11 12-4 0-12 13 1 4-11 11 6Z"
                fill="#8a9a2c"
                strokeLinejoin="round"
            />
            <path
                d="m38 40 6-9 6 9Zm24-3 6-9 6 9ZM28 62l6-9 6 9Zm22-3 6-9 6 9Zm24 3 6-9 6 9ZM36 84l6-9 6 9Zm24-2 6-9 6 9Zm22-1 5-8 5 8ZM50 100l5-8 5 8Z"
                fill="#c3cf57"
            />
        </>
    ),
    buah_naga: (
        <>
            <path d="M60 12c26 0 42 24 42 52s-18 48-42 48-42-20-42-48 16-52 42-52Z" fill="#e2357a" />
            <path d="M84 22c12 9 18 25 18 42 0 28-18 48-42 48-8 0-15-2-21-6 36 0 56-38 45-84Z" fill="#b81f5c" />
            <path
                d="M60 14C52 8 48 4 48 0c8 0 12 4 14 10 4-6 8-9 15-9-1 7-6 12-17 13ZM24 44C12 42 6 34 6 26c10 2 18 8 18 18Zm72 0c12-2 18-10 18-18-10 2-18 8-18 18ZM20 78C10 80 2 74 0 66c10-2 18 2 20 12Zm80 0c10 2 18-4 20-12-10-2-18 2-20 12Z"
                fill="#7cc65f"
            />
            <path
                d="M46 46c-8-4-10-12-8-20 8 4 12 10 8 20Zm28 0c8-4 10-12 8-20-8 4-12 10-8 20ZM60 70c-8-6-9-14-4-24 8 6 10 14 4 24Zm-24 14c-8-4-11-12-8-20 8 4 12 11 8 20Zm48 0c8-4 11-12 8-20-8 4-12 11-8 20ZM60 104c-8-6-9-13-4-22 8 6 10 13 4 22Z"
                fill="#a5dc90"
            />
        </>
    ),
    pepaya: (
        <>
            <path
                d="M60 4c14 0 18 16 24 30 8 18 20 28 20 48 0 20-18 34-44 34S16 102 16 82c0-20 12-30 20-48C42 20 46 4 60 4Z"
                fill="#6fae3e"
            />
            <path
                d="M60 11c9 0 13 13 18 26 8 18 19 27 19 45 0 16-15 27-37 27S23 98 23 82c0-18 11-27 19-45 5-13 9-26 18-26Z"
                fill="#ff9a3d"
            />
            <path
                d="M60 36c6 0 8 10 12 20 5 11 10 16 10 25 0 10-9 17-22 17s-22-7-22-17c0-9 5-14 10-25 4-10 6-20 12-20Z"
                fill="#ffc27a"
            />
            <path
                d="M59 48h.1M54 60h.1M65 60h.1M59 70h.1M49 74h.1M70 74h.1M47 86h.1M59 83h.1M72 86h.1M54 93h.1M65 93h.1"
                stroke="#2b2320"
                strokeWidth="8.500"
                strokeLinecap="round"
            />
        </>
    ),
};
