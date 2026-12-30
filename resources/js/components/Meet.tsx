import { useState } from 'react';

import { Face } from '@/quiz/ChoiceAnswer';
import { GoButton, SpeakButton } from '@/components/controls';
import { english, MEET } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import type { Word } from '@/types';

/** The words of an English round, before the first question. Nobody can recognise a word they never heard. */
export function Meet({ words, onStart }: { words: Word[]; onStart: () => void }) {
    const [heard, setHeard] = useState<number[]>([]);
    const isLong = words.some(({ english }) => english.length > 12);

    return (
        <div className="flex grow flex-col gap-5">
            <div className="flex items-center gap-4">
                <SpeakButton text={MEET} />
                <h1 className="text-2xl leading-snug font-bold text-pretty sm:text-3xl sm:leading-snug">{MEET}</h1>
            </div>

            <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${COLUMNS[words.length] ?? 'sm:grid-cols-3'}`}>
                {words.map((word, index) => (
                    <li key={word.english} className="flex">
                        <button
                            type="button"
                            onClick={() => {
                                setHeard([...heard, index]);
                                speak(english(word.english), word.meaning);
                            }}
                            className={`flex w-full flex-col items-center rounded-kartu border-4 bg-white p-3 transition-transform active:scale-95 ${
                                heard.includes(index) ? 'border-jalan' : 'border-white'
                            }`}
                        >
                            <span className="flex h-24 w-full items-center justify-center sm:h-28 pendek:h-20">
                                <Face card={word.face} />
                            </span>
                            <span
                                lang="en"
                                className={`mt-2 font-display leading-tight font-bold text-balance ${isLong ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}`}
                            >
                                {word.english}
                            </span>
                            <span className="text-base leading-tight text-balance sm:text-lg">{word.meaning}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <div className="flex justify-center">
                <GoButton onClick={onStart}>Mulai</GoButton>
            </div>
        </div>
    );
}

const COLUMNS: Record<number, string> = { 4: 'sm:grid-cols-4', 5: 'sm:grid-cols-5' };
