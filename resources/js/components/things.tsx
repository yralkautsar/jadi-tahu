import type { ReactNode } from 'react';

import { ANIMALS } from '@/components/animals';
import { ITEMS } from '@/components/art';
import { isPerson, PERSON_FRAME, PersonArt } from '@/components/people';
import type { AnimalName } from '@/lib/stickers';
import type { ItemName, PaintName, Picture, ThingName } from '@/types';

const INK = '#14284b';

const PAINTS: Record<PaintName, string> = {
    red: '#e8402c',
    blue: '#1c7fc0',
    yellow: '#ffc91f',
    green: '#2f9e4f',
    orange: '#ff8a1f',
    purple: '#7d4fc4',
    pink: '#ff8fb8',
    brown: '#85512f',
    black: '#23262e',
    white: '#ffffff',
};

/** Pictures the mathematics questions already have. */
const FROM_ITEMS: Partial<Record<ThingName, ItemName>> = { cat: 'kucing', duck: 'bebek', fish: 'ikan' };

const FROM_ANIMALS: Partial<Record<ThingName, AnimalName>> = {
    elephant: 'gajah',
    giraffe: 'jerapah',
    zebra: 'zebra',
    penguin: 'penguin',
    turtle: 'penyu',
    butterfly: 'kupu_kupu',
    owl: 'burung_hantu',
    bat: 'kelelawar',
    whale: 'paus_biru',
    octopus: 'gurita',
    capybara: 'kapibara',
};

const DRAWN: Partial<Record<ThingName, ReactNode>> = {
    dog: (
        <>
            <path d="M14 26C14 13 22 7 32 7s18 6 18 19v12c0 12-8 19-18 19s-18-7-18-19Z" fill="#c98b52" />
            <path d="M32 7c10 0 18 6 18 19v8c-8 0-13-4-13-12 0-6-2-11-5-15Z" fill="#f3e3cd" />
            <path
                d="M17 12C8 9 2 17 3 29c0 9 4 14 8 13 5-1 6-9 6-17Zm30 0c9-3 15 5 14 17 0 9-4 14-8 13-5-1-6-9-6-17Z"
                fill="#7a4a2b"
            />
            <ellipse cx="32" cy="44" rx="11" ry="9" fill="#fff" />
            <circle cx="23" cy="29" r="3.500" fill={INK} />
            <circle cx="41" cy="29" r="3.500" fill={INK} />
            <path d="M27 38h10c0 4-2 6-5 6s-5-2-5-6Z" fill={INK} />
            <path d="M28 49c1 7 7 7 8 0Z" fill="#f0708f" />
        </>
    ),
    rabbit: (
        <>
            <path d="M24 31C15 26 12 4 20 2c8-1 11 16 9 27Zm16 0c9-5 12-27 4-29-8-1-11 16-9 27Z" fill="#e9e4ee" />
            <path d="M23 25c-4-5-5-17-2-18 4 0 5 10 4 18Zm18 0c4-5 5-17 2-18-4 0-5 10-4 18Z" fill="#f7a8b8" />
            <ellipse cx="32" cy="43" rx="20" ry="18" fill="#e9e4ee" />
            <circle cx="24" cy="40" r="3.500" fill={INK} />
            <circle cx="40" cy="40" r="3.500" fill={INK} />
            <path d="m29 46 3 3 3-3Z" fill="#f0708f" stroke="#f0708f" strokeWidth="2" strokeLinejoin="round" />
            <path d="M28 52h8v6c0 1-8 1-8 0Z" fill="#fff" stroke={INK} strokeWidth="1.500" strokeLinejoin="round" />
            <path d="M32 52v6" stroke={INK} strokeWidth="1.500" />
        </>
    ),
    cow: (
        <>
            <path d="M16 15C11 14 9 9 10 4c5 1 10 4 11 9Zm32 0c5-1 7-6 6-11-5 1-10 4-11 9Z" fill="#e8cf9d" />
            <path d="M15 20C8 15 2 17 2 22c1 6 8 8 14 6Zm34 0c7-5 13-3 13 2-1 6-8 8-14 6Z" fill="#6b4a3a" />
            <path d="M14 22c0-8 8-12 18-12s18 4 18 12l-3 22H17Z" fill="#f3e8db" />
            <path d="M14 22c0-7 6-11 14-12 1 10-1 20-12 24Z" fill="#6b4a3a" />
            <path d="M50 22c0-5-3-8-7-10-2 7 0 13 6 17Z" fill="#6b4a3a" />
            <ellipse cx="32" cy="47" rx="18" ry="13" fill="#f7b3bd" />
            <circle cx="23" cy="27" r="3.500" fill={INK} stroke="#fff" strokeWidth="1.500" />
            <circle cx="41" cy="27" r="3.500" fill={INK} stroke="#fff" strokeWidth="1.500" />
            <ellipse cx="25" cy="44" rx="2.500" ry="3.500" fill="#b9606f" />
            <ellipse cx="39" cy="44" rx="2.500" ry="3.500" fill="#b9606f" />
            <path d="M27 53c3 2 7 2 10 0" stroke="#b9606f" strokeWidth="2.500" strokeLinecap="round" fill="none" />
        </>
    ),
    bird: (
        <>
            <path d="M12 42 1 40l6 6-3 6 14 0Z" fill="#c7452f" />
            <path d="M28 54v7m8-8v8m-12 0h7m2 0h7" stroke="#8a5a3b" strokeWidth="3" strokeLinecap="round" />
            <path
                d="M8 44c5-4 10-9 14-15 3-13 10-21 20-21 9 0 15 7 15 16 0 18-10 32-26 32-10 0-18-4-23-12Z"
                fill="#ef5b3f"
            />
            <path d="M56 22c4 1 7 3 7 5-2 2-5 2-8 2Z" fill="#ffb300" />
            <path d="M34 54c10-1 18-9 21-21-12-2-21 6-21 21Z" fill="#ffd9a8" />
            <path d="M14 42c4-12 16-17 26-11-1 12-14 19-26 11Z" fill="#a93423" />
            <circle cx="46" cy="20" r="4.500" fill="#fff" />
            <circle cx="47" cy="20" r="2.700" fill={INK} />
        </>
    ),
};

/** The four times of day a greeting belongs to. */
const TIMES: Partial<Record<ThingName, ReactNode>> = {
    morning: (
        <>
            <rect width="64" height="64" rx="8" fill="#ffd9a0" />
            <path
                d="M32 14v6M12 22l5 4m35-4-5 4M5 40h6m42 0h6"
                stroke="#ff8a1f"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <circle cx="32" cy="42" r="15" fill="#ffb300" />
            <path d="M0 44c16-8 42-8 64 0v12a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill="#7cc65f" />
        </>
    ),
    afternoon: (
        <>
            <rect width="64" height="64" rx="8" fill="#8fd3f4" />
            <path
                d="M32 3v3M17 9l2 2m28-2-2 2M12 22h3m34 0h3M19 33l-2 2m28-2 2 2"
                stroke="#ffc91f"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <circle cx="32" cy="21" r="12" fill="#ffc91f" />
            <path d="M0 48c16-6 42-6 64 0v8a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill="#7cc65f" />
        </>
    ),
    evening: (
        <>
            <rect width="64" height="64" rx="8" fill="#3b4a8c" />
            <path d="M50 8a9 9 0 1 0 6 15A11 11 0 0 1 50 8Z" fill="#fff3c4" />
            <path d="M10 12h.1M26 8h.1M36 20h.1M8 28h.1" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <path d="M0 52h64v4a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill="#2a5a4a" />
            <path d="M14 36h34v20H14Z" fill="#e8a15c" />
            <path d="m9 38 22-17 22 17Z" fill="#c7452f" />
            <path d="M19 41h9v8h-9Zm16 0h8v15h-8Z" fill="#ffe08a" />
        </>
    ),
    night: (
        <>
            <rect width="64" height="64" rx="8" fill="#5d6fc0" />
            <path d="M36 5h22v20H36Z" fill="#1f2a5c" stroke="#fff" strokeWidth="2.500" />
            <path d="M50 9a5.500 5.500 0 1 0 4 9 7 7 0 0 1-4-9Z" fill="#fff3c4" />
            <path d="M3 24h6v34H3Zm52 14h6v20h-6Z" fill="#8a5a3b" />
            <path d="M8 44h48v10H8Z" fill="#fff" />
            <rect x="9" y="33" width="21" height="12" rx="5" fill="#fff" />
            <circle cx="21" cy="33" r="8.500" fill="#e0a878" />
            <path d="M12.500 32c0-7 5-10 9-10s8 3 8 8c-5-3-12-3-17 2Z" fill="#33241d" />
            <path
                d="M17 34c1 1.500 3 1.500 4 0m3 0c1 1.500 3 1.500 4 0"
                stroke={INK}
                strokeWidth="1.500"
                strokeLinecap="round"
                fill="none"
            />
            <path d="M22 41c10-5 26-4 34 1v10H18Z" fill="#ff8fb8" />
        </>
    ),
};

/** `edge` keeps white and yellow visible on a white card. */
function painted(thing: ThingName, color: string, edge: string): ReactNode {
    switch (thing) {
        case 'balloon':
            return (
                <>
                    <path d="M32 46c-3 6 4 8 0 16" stroke={INK} strokeWidth="2.500" strokeLinecap="round" fill="none" />
                    <g fill={color} stroke={edge} strokeWidth="2" strokeLinejoin="round">
                        <path d="m27 49 5-5 5 5Z" />
                        <path d="M32 3c11 0 19 9 19 20S41 44 32 44 13 34 13 23 21 3 32 3Z" />
                    </g>
                    <path
                        d="M21 24c0-6 3-10 7-12"
                        stroke="#fff"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                        opacity=".7"
                    />
                </>
            );
        case 'ball':
            return (
                <>
                    <circle cx="32" cy="32" r="26" fill={color} stroke={edge} strokeWidth="2" />
                    <path
                        d="M16 13c8 10 8 28 0 38M48 13c-8 10-8 28 0 38"
                        stroke="#fff"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                    />
                </>
            );
        case 'car':
            return (
                <>
                    <path
                        d="M4 45V34c0-4 3-6 7-7l5-1 7-11c1-2 3-3 5-3h14c3 0 5 1 6 3l6 11c4 1 7 4 7 8v11Z"
                        fill={color}
                        stroke={edge}
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    <path d="m21 26 5-8c1-1 2-2 3-2h3v10Zm15-10h5c2 0 3 1 4 2l4 8H36Z" fill="#d8f0fb" />
                    <circle cx="18" cy="46" r="8" fill={INK} />
                    <circle cx="46" cy="46" r="8" fill={INK} />
                    <circle cx="18" cy="46" r="3" fill="#cfd8e3" />
                    <circle cx="46" cy="46" r="3" fill="#cfd8e3" />
                </>
            );
        case 'hat':
            return (
                <>
                    <path
                        d="M9 41c0-16 9-27 22-27s22 11 22 27Z"
                        fill={color}
                        stroke={edge}
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M31 14c-6 7-8 16-8 27m8-27c6 7 8 16 8 27"
                        stroke="#fff"
                        strokeWidth="2.500"
                        fill="none"
                        opacity=".6"
                    />
                    <path
                        d="M9 40h45c5 0 9 4 9 9 0 2-2 3-4 2-6-3-13-4-22-4H9Z"
                        fill={color}
                        stroke={edge}
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    <circle cx="31" cy="13" r="4" fill={color} stroke={edge} strokeWidth="2" />
                </>
            );
        default:
            return (
                <path
                    d="M20 9c7-5 14 0 20-1 9-1 16 6 15 14-1 5 4 8 4 14 0 9-8 12-14 12-5 0-7 8-15 8s-9-7-14-9C8 44 3 38 6 30c2-5 0-8 3-13 3-4 7-5 11-8Z"
                    fill={color}
                    stroke={edge}
                    strokeWidth="2.500"
                />
            );
    }
}

export function PictureArt({
    picture: { thing, paint, small, with: beside },
    className = '',
}: {
    picture: Picture;
    className?: string;
}) {
    if (isPerson(thing)) {
        return (
            <svg viewBox={beside ? '0 0 122 72' : PERSON_FRAME} aria-hidden="true" className={className}>
                <PersonArt who={thing} />
                {beside && (
                    <>
                        <path
                            d="M72 3h44c3 0 6 3 6 6v44c0 3-3 6-6 6H78c-3 0-6-3-6-6V38l-9-5 9-5Z"
                            fill="#fff"
                            stroke={INK}
                            strokeWidth="2.500"
                            strokeLinejoin="round"
                            transform="translate(-1 1)"
                        />
                        <svg x="75" y="10" width="42" height="42">
                            <PictureArt picture={{ thing: beside, paint: null, small: false }} className="size-full" />
                        </svg>
                    </>
                )}
            </svg>
        );
    }

    const animal = FROM_ANIMALS[thing];
    const item = FROM_ITEMS[thing];
    const color = PAINTS[paint ?? 'red'];

    return (
        <svg viewBox={animal ? '-4 -4 128 128' : '0 0 64 64'} aria-hidden="true" className={className}>
            <g transform={small ? 'translate(32 60) scale(.42) translate(-32 -60)' : undefined}>
                {animal
                    ? ANIMALS[animal]
                    : item
                      ? ITEMS[item]
                      : (DRAWN[thing] ?? TIMES[thing] ?? painted(thing, color, paint === 'white' ? '#8a96a8' : color))}
            </g>
        </svg>
    );
}
