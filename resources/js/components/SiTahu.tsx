import type { ReactNode } from 'react';

const INK = '#14284b';

export type Mood = 'bertanya' | 'berpikir' | 'senang';

const FACES: Record<Mood, ReactNode> = {
    bertanya: (
        <>
            <circle cx="25" cy="36" r="4.5" fill={INK} />
            <circle cx="45" cy="36" r="4.5" fill={INK} />
            <circle cx="35" cy="50" r="4" fill={INK} />
        </>
    ),
    berpikir: (
        <>
            <circle cx="27" cy="33" r="4" fill={INK} />
            <circle cx="47" cy="33" r="4" fill={INK} />
            <path d="M30 51l10-2M41 23l10-3" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
    ),
    senang: (
        <>
            <path d="M20 36q5-7 10 0M40 36q5-7 10 0" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M25 45h20a10 10 0 0 1-20 0Z" fill={INK} />
        </>
    ),
};

/** The mascot, a block of tofu whose name also means "knows". It asks and wonders, and is never sad about an answer. */
export function SiTahu({ mood, className }: { mood: Mood; className?: string }) {
    return (
        <svg viewBox="5 1 70 68" aria-hidden="true" className={className}>
            <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
                <path d="M8 14 18 4h54L62 14Z" fill="#fff" />
                <path d="M62 14 72 4v50L62 66Z" fill="#e6dcc3" />
                <rect x="8" y="14" width="54" height="52" rx="4" fill="#fffdf5" />
            </g>
            <circle cx="17" cy="45" r="4" fill="#ff9c8a" />
            <circle cx="53" cy="45" r="4" fill="#ff9c8a" />
            {FACES[mood]}
        </svg>
    );
}
