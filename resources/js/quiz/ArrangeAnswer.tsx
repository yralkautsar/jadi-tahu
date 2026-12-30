import { useState } from 'react';

import { GoButton } from '@/components/controls';
import { spokenWord } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import type { Arrange } from '@/types';

interface Props {
    interaction: Arrange;
    solved: boolean;
    onAnswer: (placed: number[]) => void;
}

const TILE =
    'min-h-14 rounded-xl border-3 border-tinta bg-white px-4 font-display text-2xl leading-none font-bold transition-transform active:scale-95 sm:min-h-16 sm:px-5 sm:text-4xl';

/** Every touched word joins the end of the sentence and says its name. Touching it there takes it back. */
export function ArrangeAnswer({ interaction: { words }, solved, onAnswer }: Props) {
    const [placed, setPlaced] = useState<number[]>([]);

    function add(index: number) {
        setPlaced([...placed, index]);
        speak(spokenWord(words[index]!));
    }

    function tile(index: number, label: string, onClick: () => void) {
        return (
            <button
                key={index}
                type="button"
                lang="en"
                data-word={index}
                disabled={solved}
                aria-label={`${words[index]}, ${label}`}
                onClick={onClick}
                className={TILE}
            >
                {words[index]}
            </button>
        );
    }

    return (
        <div>
            <section
                aria-label="Kalimatmu"
                className={`flex min-h-24 flex-wrap items-center gap-2 rounded-kartu border-4 bg-white p-3 sm:min-h-28 sm:gap-3 sm:p-4 ${
                    solved ? 'border-jalan' : 'border-dashed border-tinta'
                }`}
            >
                {placed.map((index) =>
                    tile(index, 'kembalikan', () => setPlaced(placed.filter((other) => other !== index))),
                )}
            </section>
            {!solved && (
                <>
                    <section
                        aria-label="Pilihan kata"
                        className="mt-4 flex min-h-18 flex-wrap items-center justify-center gap-2 sm:min-h-20 sm:gap-3"
                    >
                        {words.map((_, index) => !placed.includes(index) && tile(index, 'pasang', () => add(index)))}
                    </section>
                    <div className="mt-5 flex justify-center">
                        <GoButton disabled={placed.length < words.length} onClick={() => onAnswer(placed)}>
                            Sudah pas
                        </GoButton>
                    </div>
                </>
            )}
        </div>
    );
}
