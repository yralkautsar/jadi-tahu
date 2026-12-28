import type { ReactNode } from 'react';

import type { AnimalName } from '@/lib/stickers';

const INK = '#14284b';

export const ANIMALS: Record<AnimalName, ReactNode> = {
    kapibara: (
        <>
            <path d="M44 88h11v18H44Zm44 0h11v18H88Z" fill="#7d5130" />
            <path d="M52 44h34c18 0 28 14 28 30s-8 24-22 24H50c-14 0-20-10-20-24Z" fill="#b57e4d" />
            <path d="M36 88h12v18H36Zm42 0h12v18H78Z" fill="#96643b" />
            <path d="M32 103h17v5H32Zm42 0h17v5H74Z" fill="#5f3c22" />
            <path d="M46 28c-1-8 10-10 13-3 1 4-1 8-5 9Z" fill="#96643b" />
            <path
                d="M24 28h26c10 0 16 8 16 20v10c0 11-7 18-18 18H18C9 76 5 70 5 61v-9c0-14 7-24 19-24Z"
                fill="#c48d5a"
            />
            <path d="M5 56v-5c1-7 3-12 7-16 8 0 12 5 12 12 0 8-7 11-19 9Z" fill="#6d4628" />
            <path d="M10 44v4m7-4v4" stroke="#2c1b10" strokeWidth="3" strokeLinecap="round" />
            <path d="M14 63c5 3 11 3 16 0" stroke="#6d4628" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="42" cy="42" r="4" fill={INK} />
            <circle cx="43.5" cy="40.5" r="1.300" fill="#fff" />
        </>
    ),
    gurita: (
        <>
            <g stroke="#e0567c" strokeWidth="11" strokeLinecap="round" fill="none">
                <path d="M38 66C26 72 22 82 10 78" />
                <path d="M44 72c-6 12-14 18-24 24" />
                <path d="M52 74c-1 14-6 24-14 34" />
                <path d="M57 76c0 12-1 22-4 32" />
                <path d="M63 76c0 12 1 22 4 32" />
                <path d="M68 74c1 14 6 24 14 34" />
                <path d="M76 72c6 12 14 18 24 24" />
                <path d="M82 66c12 6 16 16 28 12" />
            </g>
            <path
                d="M60 8c22 0 34 16 34 34 0 14-6 22-10 30-4 9-44 9-48 0-4-8-10-16-10-30C26 24 38 8 60 8Z"
                fill="#f0708f"
            />
            <circle cx="47" cy="50" r="8" fill="#fff" />
            <circle cx="73" cy="50" r="8" fill="#fff" />
            <circle cx="48" cy="51" r="4.5" fill={INK} />
            <circle cx="72" cy="51" r="4.5" fill={INK} />
            <path d="M53 65c4 4 10 4 14 0" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path
                d="M44 24c3-4 6-6 11-7"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                opacity=".6"
            />
        </>
    ),
    kupu_kupu: (
        <>
            <path
                d="M57 54C46 24 28 12 13 16 2 20 4 46 16 56c10 8 28 8 41 2Zm6 0c11-30 29-42 44-38 11 4 9 30-3 40-10 8-28 8-41 2Z"
                fill="#ff8a1f"
            />
            <path
                d="M57 60C40 60 24 66 20 78c-3 12 8 26 20 24 12-3 16-22 17-38Zm6 0c17 0 33 6 37 18 3 12-8 26-20 24-12-3-16-22-17-38Z"
                fill="#ffc933"
            />
            <circle cx="24" cy="34" r="8" fill="#fff" />
            <circle cx="96" cy="34" r="8" fill="#fff" />
            <circle cx="37" cy="84" r="6" fill="#e8402c" />
            <circle cx="83" cy="84" r="6" fill="#e8402c" />
            <path
                d="M58 30C56 18 50 12 44 9m18 21c2-12 8-18 14-21"
                stroke={INK}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="m56 50-9 5-2 8m12-6-8 8v8m9-7-5 10 2 8m9-34 9 5 2 8m-12-6 8 8v8m-9-7 5 10-2 8"
                stroke={INK}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            <path d="M53 40a7 7 0 0 1 14 0c0 4-1 6-1 10l-2 40c-1 6-7 6-8 0l-2-40c0-4-1-6-1-10Z" fill={INK} />
            <circle cx="57" cy="39" r="2" fill="#fff" />
            <circle cx="63" cy="39" r="2" fill="#fff" />
        </>
    ),
    gajah: (
        <>
            <path d="M46 84h14v24H46Zm44 0h14v24H90Z" fill="#7488a3" />
            <path d="M54 36h34c16 0 24 14 24 30v24H50Z" fill="#9fb1c8" />
            <path d="M56 82h15v26H56Zm26 0h15v26H82Z" fill="#8c9fb8" />
            <path d="M112 60c5 6 5 14 3 20" stroke="#7488a3" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path
                d="M40 22c18 0 28 12 28 28S58 78 44 78c-6 0-10-2-13-5-2 8-3 14-1 22 1 6-2 10-7 10-6 0-9-5-10-13-2-16 0-28 2-42 1-16 9-28 25-28Z"
                fill="#aebfd4"
            />
            <path d="M16 66h14m-16 11h14m-14 11h15" stroke="#8498b2" strokeWidth="3" strokeLinecap="round" />
            <path d="M56 24c18-6 32 6 32 24S74 76 62 70c-8-4-12-14-12-24 0-9 1-19 6-22Z" fill="#8c9fb8" />
            <path d="M61 33c10-3 18 5 18 15S70 66 64 62c-5-3-7-9-7-16 0-6 1-11 4-13Z" fill="#e8b4c0" />
            <path d="M34 72c-3 5-1 10 4 13 1-5 2-8 4-11Z" fill="#fff" />
            <circle cx="35" cy="46" r="4" fill={INK} />
        </>
    ),
    jerapah: (
        <>
            <path d="M52 86h8v26h-8Zm34 0h8v26h-8Z" fill="#dba02c" />
            <path d="M50 66h42c8 0 12 6 12 14v14H48c-6 0-8-6-6-14Z" fill="#ffcf4d" />
            <path d="M44 88h9v24h-9Zm34 0h9v24h-9Z" fill="#f2b838" />
            <path d="M36 22h15l16 48H42Z" fill="#ffcf4d" />
            <path d="M33 10v-6m9 6V4" stroke="#8f5a26" strokeWidth="4" strokeLinecap="round" />
            <path d="M46 12c5-5 12-5 14-2-3 5-8 7-13 6Z" fill="#f2b838" />
            <path d="M30 9h14c7 0 9 6 7 12-2 7-8 10-15 11l-14 3c-8 1-11-8-4-12Z" fill="#ffcf4d" />
            <path d="M17 24c-5 4-3 12 5 11l5-1c2-5-1-13-6-13Z" fill="#c98a45" />
            <circle cx="36" cy="18" r="3" fill={INK} />
            <path
                d="M47 34l8 2-3 9-7-3Zm1 18 10-2 3 9-9 4Zm8 22 12-3 3 11-12 5Zm22-4 12-1 2 9-11 4Zm-3 15 9 1-2 7h-8Zm19 1 9-2v9h-9Z"
                fill="#b8702c"
            />
            <path d="M104 74c5 5 6 10 5 17" stroke="#dba02c" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M44 107h9v5h-9Zm8 0h8v5h-8Zm26 0h9v5h-9Zm8 0h8v5h-8Z" fill="#6b4423" />
        </>
    ),
    paus_biru: (
        <>
            <path d="M92 58c4-12 2-22-4-32 11 0 17 5 19 12 3-7 7-10 13-10 0 16-6 26-16 34Z" fill="#2f7fb8" />
            <path
                d="M4 66c0-20 20-30 44-30 26 0 40 12 48 14 6 2 10-2 14 2 2 20-18 46-56 46C24 98 4 88 4 66Z"
                fill="#4a9fd6"
            />
            <path d="M5 72c12 4 30 5 46 2 2 10-2 18-8 24C22 97 7 88 5 72Z" fill="#d9ecf7" />
            <path
                d="M14 78c8 2 20 3 33 1M20 86c8 2 16 2 25 0"
                stroke="#94bfda"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M56 78c6 2 14 12 13 26-10-2-18-10-20-20Z" fill="#2f7fb8" />
            <circle cx="36" cy="62" r="3.5" fill={INK} />
            <path
                d="M42 36c0-8-2-12-8-15m8 15c0-8 2-12 8-15"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="M42 34c0-8-2-11-7-13m7 13c0-8 2-11 7-13"
                stroke="#8fd0f2"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
            />
        </>
    ),
    penguin: (
        <>
            <path d="M44 102c-8 0-14 3-16 8h26l2-8Zm32 0c8 0 14 3 16 8H66l-2-8Z" fill="#ff9416" />
            <path d="M32 50c-12 10-20 26-20 38 8 0 16-6 22-16Zm56 0c12 10 20 26 20 38-8 0-16-6-22-16Z" fill="#1d3357" />
            <path
                d="M60 8c20 0 28 14 28 32 0 10 6 18 6 34 0 20-12 32-34 32S26 94 26 74c0-16 6-24 6-34C32 22 40 8 60 8Z"
                fill="#2b4570"
            />
            <path
                d="M60 36c6-16 25-14 25 2 0 10 3 22 3 36 0 16-12 26-28 26s-28-10-28-26c0-14 3-26 3-36 0-16 19-18 25-2Z"
                fill="#fff"
            />
            <circle cx="46" cy="42" r="4" fill={INK} />
            <circle cx="74" cy="42" r="4" fill={INK} />
            <path d="M50 49c6-4 14-4 20 0-2 7-6 11-10 11s-8-4-10-11Z" fill="#ff9416" />
        </>
    ),
    orang_utan: (
        <>
            <path
                d="M34 58C18 62 8 78 8 104c0 6 13 6 14 0 2-18 8-26 18-30Zm52 0c16 4 26 20 26 46 0 6-13 6-14 0-2-18-8-26-18-30Z"
                fill="#c75a1c"
            />
            <path d="M60 50c22 0 34 16 34 34 0 16-12 24-34 24S26 100 26 84c0-18 12-34 34-34Z" fill="#d96a24" />
            <path d="M60 68c12 0 18 8 18 18s-7 15-18 15-18-5-18-15 6-18 18-18Z" fill="#e88a48" />
            <path
                d="M34 100c0-6 18-6 18 2 0 7-6 10-14 10-6 0-10-4-4-12Zm52 0c0-6-18-6-18 2 0 7 6 10 14 10 6 0 10-4 4-12Z"
                fill="#8c5a3c"
            />
            <path d="M60 4c20 0 32 12 32 30S78 64 60 64 28 52 28 34 40 4 60 4Z" fill="#d96a24" />
            <path
                d="M60 20c5-6 18-4 19 6 1 5-1 8 1 14 2 12-8 20-20 20s-22-8-20-20c2-6 0-9 1-14 1-10 14-12 19-6Z"
                fill="#b98563"
            />
            <path d="M60 38c10 0 15 5 15 11s-6 10-15 10-15-4-15-10 5-11 15-11Z" fill="#d6a886" />
            <circle cx="51" cy="30" r="3.5" fill={INK} />
            <circle cx="69" cy="30" r="3.5" fill={INK} />
            <path d="M57 42h.1m5.900 0h.1" stroke="#6b4530" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M52 50c4 4 12 4 16 0" stroke="#6b4530" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
    ),
    penyu: (
        <>
            <path d="M42 74C24 78 10 90 6 104c16 2 34-6 46-18Z" fill="#5da04a" />
            <path d="M88 74c10 2 20 8 24 18-10 3-22 0-30-8Z" fill="#4c8a3b" />
            <path d="M30 40c4-12 20-20 28-18 0 12-8 22-18 26Z" fill="#4c8a3b" />
            <path d="M34 56c-4-8-12-14-20-12C5 46 2 56 5 64c3 8 12 11 20 9 7-1 11-6 13-9Z" fill="#7bbf62" />
            <path d="M30 70c-2-20 14-38 40-38 24 0 40 16 42 36 0 8-14 16-40 16-24 0-40-6-42-14Z" fill="#b8763a" />
            <path
                d="M50 43h15l7 12-7 13H48l-7-12Zm22-3c10 0 18 4 24 10l-3 6H77l-7-12Zm5 21h18l8 10c-6 2-14 3-24 3h-5l-5-5Z"
                fill="#dba05c"
            />
            <path d="M32 74c8 6 22 9 40 9 20 0 34-5 39-11 0 9-14 16-39 16-22 0-38-6-40-14Z" fill="#f0d59a" />
            <circle cx="15" cy="55" r="3.5" fill={INK} />
            <path d="M7 65c3 2 7 2 10 0" stroke="#3a6b2d" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
    ),
    burung_hantu: (
        <>
            <path d="M8 104h104v8H8Z" fill="#7a4a2b" />
            <path
                d="M28 14 46 22h28L92 14v32c4 10 6 20 6 30 0 20-16 30-38 30S22 96 22 76c0-10 2-20 6-30Z"
                fill="#a5703f"
            />
            <path d="M22 62c-6 14-4 30 8 38 6-12 6-26 2-40Zm76 0c6 14 4 30-8 38-6-12-6-26-2-40Z" fill="#7d5130" />
            <path d="M60 62c14 0 22 8 22 20s-8 21-22 21-22-9-22-21 8-20 22-20Z" fill="#f0d9b5" />
            <path
                d="m46 73 3 4 3-4m5 0 3 4 3-4m5 0 3 4 3-4M51 83l3 4 3-4m6 0 3 4 3-4m-12 9 3 4 3-4"
                stroke="#a5703f"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            <circle cx="44" cy="42" r="17" fill="#f0d9b5" />
            <circle cx="76" cy="42" r="17" fill="#f0d9b5" />
            <circle cx="44" cy="42" r="12" fill="#ffc933" />
            <circle cx="76" cy="42" r="12" fill="#ffc933" />
            <circle cx="44" cy="42" r="7" fill={INK} />
            <circle cx="76" cy="42" r="7" fill={INK} />
            <circle cx="46.5" cy="39.5" r="2.200" fill="#fff" />
            <circle cx="78.5" cy="39.5" r="2.200" fill="#fff" />
            <path d="M54 48h12l-6 13Z" fill="#ff9416" />
            <path d="M46 100v8m6-8v8m16-8v8m6-8v8" stroke="#ff9416" strokeWidth="5" strokeLinecap="round" />
        </>
    ),
    kelelawar: (
        <>
            <path
                d="M50 46C38 30 24 24 4 28c6 8 6 14 4 24 8-2 14 0 18 8 6-6 12-4 16 4 4-4 8-6 12-4Zm20 0c12-16 26-22 46-18-6 8-6 14-4 24-8-2-14 0-18 8-6-6-12-4-16 4-4-4-8-6-12-4Z"
                fill="#5b4a7a"
            />
            <path
                d="M48 46C36 38 22 32 10 32m38 18c-8 0-14 4-22 8M72 46c12-8 26-14 38-14M72 50c8 0 14 4 22 8"
                stroke="#8472a8"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M52 92v10m16-10v10" stroke="#3f3257" strokeWidth="5" strokeLinecap="round" />
            <path d="M60 44c14 0 20 12 20 26s-8 26-20 26-20-12-20-26 6-26 20-26Z" fill="#7a5c48" />
            <path d="M60 62c8 0 11 6 11 14s-4 14-11 14-11-6-11-14 3-14 11-14Z" fill="#b08d74" />
            <path d="m38 34 2-24 16 14h8L80 10l2 24c0 14-10 22-22 22s-22-8-22-22Z" fill="#7a5c48" />
            <path d="m43 28 1-10 8 8Zm34 0-1-10-8 8Z" fill="#e8a9a0" />
            <circle cx="51" cy="37" r="4.5" fill={INK} />
            <circle cx="69" cy="37" r="4.5" fill={INK} />
            <circle cx="52.5" cy="35.5" r="1.5" fill="#fff" />
            <circle cx="70.5" cy="35.5" r="1.5" fill="#fff" />
            <path d="M57 43h6l-3 3Z" fill="#3f2a20" stroke="#3f2a20" strokeWidth="2" strokeLinejoin="round" />
            <path d="M54 48c3 3 9 3 12 0" stroke="#3f2a20" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
    ),
    komodo: (
        <>
            <path d="M78 56c16 2 22 12 26 24 3 8 8 12 16 12 2 0 3 3 1 5-14 6-26 0-32-9-4-6-10-6-14-6Z" fill="#7c8359" />
            <path
                d="M44 80 36 98H24m52-20 6 18h12"
                stroke="#666d47"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            <path d="M34 54c14-8 44-10 58 4 8 8 6 26-6 30-14 4-36 2-46-4Z" fill="#8b9364" />
            <path
                d="M54 82 50 102H38m42-18 2 18H70"
                stroke="#7c8359"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            <path
                d="M10 38c8-10 24-12 34-6 8 5 12 16 10 26-2 8-14 10-22 4-8-4-16-4-22-8-5-3-5-11 0-16Z"
                fill="#8b9364"
            />
            <path
                d="M8 50C3 52 2 56-1 60m9-10c-2 5 0 9 1 13"
                stroke="#ffc933"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M9 50c8 2 16 1 24 3" stroke="#565c3a" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="30" cy="38" r="3.5" fill={INK} />
            <path
                d="M58 58h.1M70 56h.1M82 62h.1M64 68h.1M76 70h.1M52 68h.1M94 74h.1M46 44h.1"
                stroke="#666d47"
                strokeWidth="6"
                strokeLinecap="round"
            />
        </>
    ),
    bunglon: (
        <>
            <path d="M2 92c30-6 80-6 116 0" stroke="#7a4a2b" strokeWidth="9" strokeLinecap="round" fill="none" />
            <path
                d="M90 66c14 0 24 8 22 20-2 10-14 12-18 4-3-6 3-11 8-8"
                stroke="#3f9d3a"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M52 72v18m28-20v18" stroke="#3f9d3a" strokeWidth="9" strokeLinecap="round" />
            <path d="M34 40c14-16 48-14 60 10 6 12 2 26-8 28H46C34 76 28 54 34 40Z" fill="#5cc04c" />
            <path
                d="m52 32 6 44m10-46 4 46m10-40 2 36"
                stroke="#ffe08a"
                strokeWidth="5"
                strokeLinecap="round"
                opacity=".85"
            />
            <path d="M10 60C8 40 22 22 40 16c10 6 14 20 10 34-3 12-12 18-24 18-8 0-15-2-16-8Z" fill="#74d162" />
            <path d="M12 60c8 2 16 1 22-3" stroke="#2c7a28" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="30" cy="42" r="11" fill="#ffc933" />
            <circle cx="30" cy="42" r="6.5" fill="#fff" />
            <circle cx="27" cy="40" r="4" fill={INK} />
        </>
    ),
    landak: (
        <>
            <g stroke="#3b3140" strokeWidth="5" strokeLinecap="round">
                <path d="M46 60 30 22m22 34L44 12m16 42L60 8m8 48 10-44m-2 48 20-40m-12 46 26-32m-22 40 30-20m-28 30 30-8m-32 18 28 4" />
            </g>
            <g stroke="#fff" strokeWidth="5" strokeLinecap="round">
                <path d="m35 34-3-7m15-2-2-7m15 4v-6m14 8 1-6m12 10 3-6m9 16 5-6m2 20 7-4m-2 16 7-2" />
            </g>
            <path d="M40 98v10m14-8v8m22-8v8m12-10v10" stroke="#5c4636" strokeWidth="8" strokeLinecap="round" />
            <path d="M24 70c8-16 24-22 40-22 24 0 36 16 36 32 0 14-12 22-34 22-20 0-32-4-42-14Z" fill="#6b5560" />
            <path
                d="M6 82c4-12 14-22 26-22 14 0 22 10 22 22S44 102 30 102c-10 0-16-6-20-10-4-2-6-6-4-10Z"
                fill="#b08a6e"
            />
            <circle cx="9" cy="84" r="5" fill={INK} />
            <path d="M14 94c4 2 8 2 12 0" stroke="#6b4a36" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="28" cy="78" r="3.5" fill={INK} />
            <path d="M40 66c4-6 12-2 10 4-2 5-8 5-10 2Z" fill="#8c6a52" />
        </>
    ),
    zebra: (
        <>
            <path d="M56 84h9v26h-9Zm36 0h9v26h-9Z" fill="#c3ccd9" />
            <path d="M50 52h42c12 0 16 10 16 20v18H48Z" fill="#e9edf3" />
            <path d="M46 86h10v24H46Zm36 0h10v24H82Z" fill="#e9edf3" />
            <path d="M108 62c6 6 6 14 4 24" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M32 18c10-8 24-2 30 12 5 12 6 24 8 40H42Z" fill="#e9edf3" />
            <path d="M42 12c14 0 24 12 28 34l-6 4c-4-16-10-28-22-32Z" fill={INK} />
            <path
                d="M34 18c-2-8 2-13 6-15 5 4 6 10 4 16Z"
                fill="#e9edf3"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <path d="M30 18c12-4 20 4 18 14-2 9-10 12-16 18-6 5-10 10-18 8-8-1-10-9-6-16Z" fill="#e9edf3" />
            <path d="M8 42c8-2 12 4 10 12-1 3-3 4-6 4-8-1-9-9-4-16Z" fill={INK} />
            <circle cx="32" cy="30" r="3.5" fill={INK} />
            <path
                d="M22 32l8 12m-14-6 7 9m17-5 14-6m-12 16 18-6m-16 16 20-6m10-6-4 34m16-36-2 36m14-34v34"
                stroke={INK}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M46 93h10m26 0h10m-46 7h10m26 0h10" stroke={INK} strokeWidth="4" />
            <path d="M46 107h10v5H46Zm10 0h9v5h-9Zm26 0h10v5H82Zm10 0h9v5h-9Z" fill={INK} />
        </>
    ),
};

export function AnimalArt({ animal, className }: { animal: AnimalName; className?: string }) {
    return (
        <svg viewBox="-4 -4 128 128" aria-hidden="true" className={className}>
            {ANIMALS[animal]}
        </svg>
    );
}
