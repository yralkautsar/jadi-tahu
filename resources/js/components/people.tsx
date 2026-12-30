import type { PersonName, ThingName } from '@/types';

const INK = '#14284b';
const BLACK = '#2b2320';
const GRAY = '#c3c8d2';

/** A person needs a little more room below than an animal, for the name. */
export const PERSON_FRAME = '-4 0 72 72';

type Hair = 'short' | 'curly' | 'bob' | 'pigtails' | 'long' | 'bun' | 'thin' | 'cap' | 'curl';

interface Look {
    shirt: string;
    skin: string;
    hair: Hair;
    hairColor?: string;
    name?: string;
    glasses?: boolean;
    mustache?: string;
    beard?: string;
    /** Children are smaller than adults. */
    size?: number;
}

const LOOKS: Record<PersonName, Look> = {
    rani: { shirt: '#e8402c', skin: '#e0a878', hair: 'pigtails', name: 'Rani' },
    budi: { shirt: '#1c7fc0', skin: '#c98a5c', hair: 'short', name: 'Budi' },
    sari: { shirt: '#ffb300', skin: '#eebb8d', hair: 'bob', name: 'Sari' },
    dimas: { shirt: '#2f9e4f', skin: '#a86c42', hair: 'curly', name: 'Dimas' },
    mother: { shirt: '#c9416f', skin: '#e0a878', hair: 'long' },
    father: { shirt: '#24598f', skin: '#c98a5c', hair: 'short', mustache: BLACK },
    sister: { shirt: '#ff8fb8', skin: '#e0a878', hair: 'pigtails', size: 0.8 },
    brother: { shirt: '#2f9e4f', skin: '#c98a5c', hair: 'short', size: 0.8 },
    baby: { shirt: '#8fd3f4', skin: '#eebb8d', hair: 'curl', size: 0.7 },
    grandmother: { shirt: '#7d4fc4', skin: '#e0a878', hair: 'bun', hairColor: GRAY, glasses: true },
    grandfather: { shirt: '#6a7a52', skin: '#c98a5c', hair: 'thin', hairColor: GRAY, glasses: true, mustache: GRAY },
    aunt: { shirt: '#2f9e8f', skin: '#eebb8d', hair: 'bob', hairColor: '#6b3b22' },
    uncle: { shirt: '#ff8a1f', skin: '#a86c42', hair: 'cap', beard: BLACK },
};

export function isPerson(thing: ThingName): thing is PersonName {
    return thing in LOOKS;
}

/** Head and shoulders on a 64 by 72 sheet. The four children carry their names, so nobody has to guess. */
export function PersonArt({ who }: { who: PersonName }) {
    const { shirt, skin, hair, hairColor = BLACK, name, glasses, mustache, beard, size = 1 } = LOOKS[who];

    return (
        <g transform={size < 1 ? `translate(32 72) scale(${size}) translate(-32 -72)` : undefined}>
            <HairBehind hair={hair} color={hairColor} />
            <path d="M5 72c0-14 11-22 27-22s27 8 27 22Z" fill={shirt} />
            <path d="M25 40h14v12c-3 5-11 5-14 0Z" fill={skin} />
            <circle cx="15" cy="30" r="4" fill={skin} />
            <circle cx="49" cy="30" r="4" fill={skin} />
            <path d="M15 27a17 17 0 0 1 34 0v4c0 10-8 17-17 17s-17-7-17-17Z" fill={skin} />
            {beard && <path d="M15 31c4 5 8 6 11 6h12c3 0 7-1 11-6 0 11-8 18-17 18s-17-7-17-18Z" fill={beard} />}
            <HairFront hair={hair} color={hairColor} />
            <circle cx="25" cy="29" r="2.300" fill={INK} />
            <circle cx="39" cy="29" r="2.300" fill={INK} />
            {glasses && (
                <path
                    d="M19 29a6 6 0 1 0 12 0 6 6 0 1 0-12 0Zm14 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0Zm-2-1h2"
                    fill="none"
                    stroke={INK}
                    strokeWidth="1.800"
                />
            )}
            {mustache && <path d="M23 38c2-4 7-4 9-2 2-2 7-2 9 2-4 1-6 1-9-1-3 2-5 2-9 1Z" fill={mustache} />}
            <path
                d={mustache ? 'M29 42c2 1.500 4 1.500 6 0' : 'M26 38c3 4 9 4 12 0'}
                stroke={beard ? '#fff' : '#8c3b2b'}
                strokeWidth="2.200"
                strokeLinecap="round"
                fill="none"
            />
            {name && (
                <>
                    <rect x="10" y="55" width="44" height="16" rx="8" fill="#fff" stroke={INK} strokeWidth="2" />
                    <text
                        x="32"
                        y="67"
                        textAnchor="middle"
                        fill={INK}
                        fontSize="12"
                        fontWeight="800"
                        className="font-display"
                    >
                        {name}
                    </text>
                </>
            )}
        </g>
    );
}

function HairBehind({ hair, color }: { hair: Hair; color: string }) {
    switch (hair) {
        case 'pigtails':
            return (
                <g fill={color}>
                    <ellipse cx="9" cy="34" rx="7" ry="11" />
                    <ellipse cx="55" cy="34" rx="7" ry="11" />
                </g>
            );
        case 'bob':
            return <path d="M12 28C10 12 20 6 32 6s22 6 20 22l1 15H11Z" fill={color} />;
        case 'long':
            return <path d="M12 28C10 12 20 6 32 6s22 6 20 22c0 12 4 18 5 30H7c1-12 5-18 5-30Z" fill={color} />;
        case 'bun':
            return <circle cx="32" cy="8" r="7" fill={color} />;
        default:
            return null;
    }
}

function HairFront({ hair, color }: { hair: Hair; color: string }) {
    switch (hair) {
        case 'short':
            return (
                <path d="M13 28C11 14 20 8 32 8s21 6 19 20c-3-1-4-5-5-8-8 1-16 0-23-3-3 2-7 6-10 11Z" fill={color} />
            );
        case 'curly':
            return (
                <path
                    d="M14 27c-5-3-4-9 0-10-1-6 5-9 9-7 3-5 11-6 14-1 5-3 11 1 10 7 6 1 7 8 3 11-3-1-4-4-5-6-9 1-18 1-26-1-2 2-3 5-5 7Z"
                    fill={color}
                />
            );
        case 'thin':
            return (
                <path
                    d="M14 30c-4-5-3-13 3-16 0 5 0 8-1 11Zm36 0c4-5 3-13-3-16 0 5 0 8 1 11ZM25 12c4-3 10-3 14 0-4 1-10 1-14 0Z"
                    fill={color}
                />
            );
        case 'cap':
            return (
                <>
                    <path d="M14 24C13 11 22 7 32 7s19 4 18 17Z" fill="#24598f" />
                    <path d="M12 22h42c5 0 7 3 6 6H14Z" fill="#1a4169" />
                </>
            );
        case 'curl':
            return (
                <path
                    d="M32 11c-6-1-6-8 0-8 5 0 5 6 1 6"
                    stroke={color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                />
            );
        default:
            return (
                <path d="M14 29c-2-14 6-21 18-21s20 7 18 21c-4-3-6-6-7-10-8 4-18 3-22 0-1 4-3 7-7 10Z" fill={color} />
            );
    }
}
