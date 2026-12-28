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
