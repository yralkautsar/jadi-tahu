import type { ReactNode } from 'react';

import { PLACES, type PlaceName } from '@/lib/places';
import type { TopicSlug } from '@/types';

function Cloud({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
    return (
        <path
            transform={`translate(${x} ${y}) scale(${size})`}
            d="M20 60a24 24 0 0 1 4-47 34 34 0 0 1 62-6 26 26 0 0 1 40 18 18 18 0 0 1-4 35Z"
            fill="#fff"
        />
    );
}

function Acacia({ x, y, size = 1 }: Spot) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <path
                d="M-8 0c4-50 0-70-34-104l10-6C-8-90 0-74 4-58c6-22 14-38 34-54l9 7C18-78 12-50 12 0Z"
                fill="#8a5a3b"
            />
            <path d="M-118-104c0-34 52-54 118-54s118 20 118 54c0 8-236 8-236 0Z" fill="#7da343" />
            <path d="M-70-136c10-20 40-30 70-30s60 10 70 30Z" fill="#93ba52" />
        </g>
    );
}

function Pine({ x, y, size = 1, color }: Spot & { color: string }) {
    return (
        <path
            transform={`translate(${x} ${y}) scale(${size})`}
            d="M-10 0v-26h-62l46-64h-28l40-60h-24L0-226l38 76H14l40 60H26l46 64H10V0Z"
            fill={color}
        />
    );
}

function Leaf({ x, y, turn, size = 1, color }: Spot & { turn: number; color: string }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
            <path d="M0 0C-70-60-70-190 0-270 70-190 70-60 0 0Z" fill={color} />
            <path
                d="M0-10v-230M0-70l-34-36M0-70l34-36M0-130l-32-36M0-130l32-36"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                opacity=".35"
            />
        </g>
    );
}

function FruitTree({ x, y, size = 1, fruit }: Spot & { fruit: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <path d="M-16 0c6-40 6-80 0-120h34c-6 40-4 80 2 120Z" fill="#8a5a3b" />
            <circle cx="-54" cy="-150" r="56" fill="#55ab48" />
            <circle cx="56" cy="-146" r="58" fill="#55ab48" />
            <circle cx="0" cy="-200" r="72" fill="#68bd59" />
            <path
                d="M-60-160h.1M-20-226h.1M34-196h.1M70-150h.1M-10-150h.1"
                stroke={fruit}
                strokeWidth="26"
                strokeLinecap="round"
            />
        </g>
    );
}

function Palm({ x, y, size = 1, flip = false }: Spot & { flip?: boolean }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
            <path d="M-14 0C-10-80 0-160 40-236l20 8C28-150 18-80 18 0Z" fill="#a87449" />
            <path
                d="M50-236c-60-40-120-20-140 30 50-20 90-20 140-30Zm0 0c-40-60-20-100 20-120 14 50 6 90-20 120Zm0 0c-60-10-90 40-80 96 30-40 56-66 80-96Zm0 0c60-40 120-20 140 30-50-20-90-20-140-30Zm0 0c50-6 80 44 70 100-26-40-48-68-70-100Z"
                fill="#3f9d3a"
            />
            <path d="M40-222h.1M62-220h.1" stroke="#7a4a2b" strokeWidth="24" strokeLinecap="round" />
        </g>
    );
}

interface Spot {
    x: number;
    y: number;
    size?: number;
}

/** `ground` stays on every screen. `props` are the things that make the place, left out where a child has to read. */
const DRAWINGS: Record<PlaceName, { ground: ReactNode; props: ReactNode }> = {
    pulau: {
        ground: (
            <>
                <path d="M0 470h1200v330H0Z" fill="#6cc9ee" />
                <path d="M0 640c200-26 400 26 600 0s400-26 600 0v160H0Z" fill="#8fd8f4" />
            </>
        ),
        props: (
            <>
                <circle cx="980" cy="150" r="66" fill="#ffd043" />
                <Cloud x={150} y={150} size={1.3} />
                <Cloud x={860} y={210} size={0.8} />
                <path d="M0 470c60-60 130-70 200-26 60-60 150-54 210 26Z" fill="#a3dba0" />
                <path d="M800 470c50-44 110-52 170-14 60-50 160-46 230 14Z" fill="#a3dba0" />
                <path d="M90 560h70m360-40h90m330 60h80" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
            </>
        ),
    },
    padang: {
        ground: (
            <>
                <path d="M0 470c220-50 420-30 640-10s380 10 560-20v360H0Z" fill="#f3c55f" />
                <path d="M0 640c260-50 520 20 760-6 180-20 320-26 440 0v166H0Z" fill="#f8d57f" />
            </>
        ),
        props: (
            <>
                <circle cx="260" cy="250" r="110" fill="#fff3c4" />
                <path d="M620 464c70-110 130-150 200-150 80 0 140 60 230 152Z" fill="#f0b95a" />
                <Cloud x={1010} y={190} size={0.9} />
                <Acacia x={170} y={500} size={1.35} />
                <Acacia x={1040} y={480} size={1.1} />
                <Acacia x={640} y={474} size={0.6} />
                <path
                    d="m60 610 6-44 10 40 12-34 2 38Zm1050 20 6-44 10 40 12-34 2 38ZM700 740l6-44 10 40 12-34 2 38Z"
                    fill="#a9a13a"
                />
            </>
        ),
    },
    hutan: {
        ground: (
            <>
                <path d="M0 480c200-40 420-20 620 0s400 10 580-20v340H0Z" fill="#7cc865" />
                <path d="M0 650c240-40 480 20 720 0s340-20 480 4v146H0Z" fill="#93d67c" />
            </>
        ),
        props: (
            <>
                <g fill="#86cf72">
                    <circle cx="120" cy="330" r="150" />
                    <circle cx="400" cy="290" r="170" />
                    <circle cx="740" cy="300" r="180" />
                    <circle cx="1060" cy="320" r="170" />
                </g>
                <path
                    d="M130 0h70c-6 180 0 330 24 500H100c24-170 34-320 30-500ZM980 0h74c-4 180 6 330 30 490H950c26-160 34-310 30-490Z"
                    fill="#8a5a3b"
                />
                <path
                    d="M200 60c120 130 260 150 390 70s270-70 390 10"
                    stroke="#4f9e43"
                    strokeWidth="12"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M340 146c-22 26-20 50 0 62 16-18 18-42 0-62Zm170 16c-22 26-20 50 0 62 16-18 18-42 0-62Zm240-78c-22 26-20 50 0 62 16-18 18-42 0-62Z"
                    fill="#4f9e43"
                />
                <Leaf x={-10} y={560} turn={-14} color="#3f8f3a" />
                <Leaf x={40} y={600} turn={28} color="#54a94a" size={0.9} />
                <Leaf x={1210} y={560} turn={14} color="#3f8f3a" />
                <Leaf x={1160} y={600} turn={-30} color="#54a94a" size={0.9} />
            </>
        ),
    },
    laut: {
        ground: (
            <>
                <path d="M0 0h1200v210c-200 36-400-30-600 0S200 240 0 210Z" fill="#9adcf7" />
                <path d="M0 650c220-46 420 10 640-6s400-40 560 0v156H0Z" fill="#f3dca6" />
            </>
        ),
        props: (
            <>
                <path d="M0 640c120-90 260-90 380-10 100-60 240-60 340 0 150-90 320-90 480 0v60H0Z" fill="#4fa9dc" />
                <path
                    d="M110 700c-30-60 30-90 0-150m56 150c-30-70 30-110 0-190m900 190c30-70-30-110 0-190m60 190c30-60-30-90 0-150"
                    stroke="#3f9d5a"
                    strokeWidth="20"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M290 706v-70m0 30-34-34m34 14 34-34M900 706v-80m0 40-38-36m38 14 38-40"
                    stroke="#ff7f8f"
                    strokeWidth="20"
                    strokeLinecap="round"
                    fill="none"
                />
                <g fill="none" stroke="#fff" strokeWidth="6">
                    <circle cx="240" cy="330" r="18" />
                    <circle cx="276" cy="280" r="11" />
                    <circle cx="640" cy="300" r="14" />
                    <circle cx="986" cy="360" r="20" />
                    <circle cx="1020" cy="300" r="11" />
                </g>
            </>
        ),
    },
    malam: {
        ground: (
            <>
                <path d="M0 490c220-46 420-10 640 0s380 0 560-30v340H0Z" fill="#a093dd" />
                <path d="M0 650c240-40 500 24 740 0s320-20 460 0v150H0Z" fill="#b8aeec" />
            </>
        ),
        props: (
            <>
                <circle cx="900" cy="170" r="84" fill="#fff3c4" />
                <circle cx="876" cy="150" r="14" fill="#f5e2a0" />
                <circle cx="926" cy="196" r="20" fill="#f5e2a0" />
                <path
                    d="M180 120h.1M330 210h.1M470 90h.1M620 180h.1M740 80h.1M1060 90h.1M1120 260h.1M90 280h.1"
                    stroke="#fff"
                    strokeWidth="13"
                    strokeLinecap="round"
                />
                <Pine x={90} y={520} size={1.5} color="#5a4fa0" />
                <Pine x={250} y={500} size={1.05} color="#6b60b3" />
                <Pine x={1110} y={510} size={1.6} color="#5a4fa0" />
                <Pine x={950} y={490} size={1} color="#6b60b3" />
                <Pine x={560} y={490} size={0.7} color="#7a6fc2" />
            </>
        ),
    },
    kebun: {
        ground: (
            <>
                <path d="M0 480c240-50 420-10 640 4s400 0 560-34v350H0Z" fill="#9bd46f" />
                <path d="M0 650c260-40 500 24 740 0s320-20 460 0v150H0Z" fill="#b4e08a" />
            </>
        ),
        props: (
            <>
                <Cloud x={520} y={120} size={1.1} />
                <Cloud x={930} y={230} size={0.7} />
                <path d="M0 500V410h1200v90h-26v-62H0v62Zm0-34h1200v14H0Z" fill="#fff" />
                <path
                    d="M40 392h22v110H40Zm160 0h22v110h-22Zm160 0h22v110h-22Zm160 0h22v110h-22Zm160 0h22v110h-22Zm160 0h22v110h-22Zm160 0h22v110h-22Zm160 0h22v110h-22Z"
                    fill="#fff"
                />
                <FruitTree x={130} y={560} size={1.3} fruit="#e8402c" />
                <FruitTree x={1080} y={550} size={1.2} fruit="#ff9416" />
                <path
                    d="M480 690h.1M720 720h.1M300 730h.1M900 700h.1"
                    stroke="#fff"
                    strokeWidth="18"
                    strokeLinecap="round"
                />
            </>
        ),
    },
    ladang: {
        ground: (
            <>
                <path d="M0 480c200-30 420-16 620-6s400 6 580-14v340H0Z" fill="#c48a52" />
                <path d="M0 650c240-26 480 14 720 0s340-14 480 0v150H0Z" fill="#d29c64" />
            </>
        ),
        props: (
            <>
                <circle cx="210" cy="170" r="70" fill="#ffd043" />
                <Cloud x={700} y={140} size={1.1} />
                <path d="M0 480c140-120 320-130 470-20 160-120 420-130 730 6v20H0Z" fill="#9ccc58" />
                <path d="M880 300h150v150H880Z" fill="#d94f3a" />
                <path d="m860 308 95-86 95 86Z" fill="#8a2f22" />
                <path d="M930 370h50v80h-50Z" fill="#fff" />
                <path
                    d="M0 560c300-24 800 24 1200 0M0 610c300-24 800 24 1200 0"
                    stroke="#a8703f"
                    strokeWidth="12"
                    fill="none"
                />
                {[70, 230, 390, 810, 970, 1130].map((x) => (
                    <path
                        key={x}
                        transform={`translate(${x} 570)`}
                        d="M0 0c-8-34-26-46-44-50 0 26 16 46 44 50Zm0 0c-6-40-2-58 0-72 12 20 12 46 0 72Zm0 0c8-34 26-46 44-50 0 26-16 46-44 50Z"
                        fill="#4f9e43"
                    />
                ))}
            </>
        ),
    },
    dapur: {
        ground: (
            <>
                <path d="M0 470h1200v330H0Z" fill="#e8a15c" />
                <path d="M0 470h1200v26H0Z" fill="#c97d3a" />
            </>
        ),
        props: (
            <>
                <path
                    d="M0 380h1200M100 290v180m100-180v180m100-180v180m100-180v180m100-180v180m100-180v180m100-180v180m100-180v180m100-180v180m100-180v180m100-180v180M0 290h1200"
                    stroke="#fff"
                    strokeWidth="8"
                    opacity=".6"
                />
                <path d="M430 60h340v210H430Z" fill="#fff" />
                <path d="M446 76h146v178H446Zm162 0h146v178H608Z" fill="#a9dff5" />
                <path
                    d="M410 40h380v34c-40 26-60 26-95 0-35 26-60 26-95 0-35 26-60 26-95 0-35 26-55 26-95 0Z"
                    fill="#e8402c"
                />
                <path d="M60 180h260v18H60Zm820 0h260v18H880Z" fill="#8a5a3b" />
                <path d="M90 118h50v62H90Zm66 20h44v42h-44Z" fill="#2f9e8f" />
                <path d="M226 180c-24 0-34-40-10-40h50c24 0 14 40-10 40Z" fill="#fff" />
                <path d="M910 180v-50h70v50Zm96 0c-10-34 0-60 22-60s32 26 22 60Z" fill="#7d4fc4" />
                <path d="M1070 180v-34h46v34Z" fill="#ffc91f" />
                <path d="M0 640h1200" stroke="#c97d3a" strokeWidth="8" />
            </>
        ),
    },
    kedai: {
        ground: (
            <>
                <path d="M0 500h1200v300H0Z" fill="#e6c7a0" />
                <path d="M0 500h1200v24H0Z" fill="#f7e3c6" />
            </>
        ),
        props: (
            <>
                <Cloud x={60} y={110} size={1} />
                <Cloud x={1010} y={150} size={0.9} />
                <path d="M210 150h780v350H210Z" fill="#fff6e6" />
                <path d="M210 380h780v120H210Z" fill="#ff9fb8" />
                <path d="M190 366h820v26H190Z" fill="#fff" />
                <path
                    d="M190 130h820v70c-26 40-91 40-117 0-26 40-91 40-117 0-26 40-91 40-117 0-26 40-91 40-117 0-26 40-91 40-117 0-26 40-91 40-117 0-26 40-92 40-118 0Z"
                    fill="#fff"
                />
                <path
                    d="M190 130h118v70c-26 40-92 40-118 0Zm235 0h117v70c-26 40-91 40-117 0Zm234 0h117v70c-26 40-91 40-117 0Zm234 0h117v70c-26 40-91 40-117 0Z"
                    fill="#e8557f"
                />
                <path d="M120 300h18v220h-18Zm942 0h18v220h-18Z" fill="#8a5a3b" />
                <circle cx="129" cy="280" r="44" fill="#68bd59" />
                <circle cx="1071" cy="280" r="44" fill="#68bd59" />
                <path d="M290 366v-50h56v50Zm510 0v-70h50v70Z" fill="#a9dff5" />
                <path d="M880 366v-44h46v44Z" fill="#ffc91f" />
            </>
        ),
    },
    pantai: {
        ground: (
            <>
                <path d="M0 400h1200v220H0Z" fill="#4db9dc" />
                <path d="M0 560c220-50 420 20 640 0s400-40 560-10v250H0Z" fill="#f6dc9c" />
                <path d="M0 680c260-30 520 20 760 0s320-14 440 0v120H0Z" fill="#fbe8b8" />
            </>
        ),
        props: (
            <>
                <circle cx="620" cy="170" r="74" fill="#ffd043" />
                <Cloud x={300} y={130} size={1} />
                <Cloud x={840} y={180} size={0.8} />
                <path d="M700 400c30-50 90-50 120-14 26-26 70-20 86 14Z" fill="#6cb86a" />
                <path d="M280 450h80m120 40h70m320-20h90" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
                <Palm x={120} y={600} size={1.25} />
                <Palm x={1090} y={590} size={1.1} flip />
            </>
        ),
    },
};

/** The flat landscape behind a page. It fills the screen, stays put on scroll and keeps the ground at the bottom. */
export function Scene({ topic, calm = false }: { topic: TopicSlug; calm?: boolean }) {
    const { place, sky } = PLACES[topic];

    return (
        <svg
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            className="fixed inset-0 -z-10 size-full"
            style={{ background: sky }}
        >
            {DRAWINGS[place].ground}
            {!calm && DRAWINGS[place].props}
        </svg>
    );
}
