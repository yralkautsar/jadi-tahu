import { useState } from 'react';

import { COLOR_WORDS, ITEM_WORDS, ItemArt, SHAPE_WORDS, ShapeArt } from '@/components/art';
import { GoButton } from '@/components/controls';
import { PictureArt } from '@/components/things';
import { cardText } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import type { Card, Choice } from '@/types';

interface Props {
    interaction: Choice;
    tried: number[];
    solved: boolean;
    onAnswer: (choice: number) => void;
}

export function ChoiceAnswer({ interaction: { cards, correct }, tried, solved, onAnswer }: Props) {
    const [picked, setPicked] = useState<number | null>(null);
    // A child who cannot read English yet has to hear a card before choosing it.
    const isListening = cardText(cards[0]!) !== null;
    const isLong = cards.some((card) => (cardText(card)?.length ?? 0) > LONG);

    function touch(index: number) {
        const text = cardText(cards[index]!);

        if (text === null) {
            onAnswer(index);

            return;
        }

        setPicked(index);
        speak(text);
    }

    return (
        <>
            <div
                className={`mx-auto grid w-full gap-3 sm:gap-5 ${COLUMNS[cards.length]} ${isLong ? 'max-sm:grid-cols-1' : ''}`}
            >
                {cards.map((card, index) => {
                    const wrong = tried.includes(index);
                    const right = solved && index === correct;

                    return (
                        <button
                            key={index}
                            type="button"
                            disabled={solved || wrong}
                            onClick={() => touch(index)}
                            aria-pressed={isListening ? picked === index : undefined}
                            aria-label={describe(card)}
                            className={`relative flex min-h-24 flex-col items-center justify-center rounded-kartu border-4 bg-white p-3 transition-[translate,box-shadow] duration-75 sm:min-h-38 ${isLong ? 'max-sm:min-h-18' : ''} ${
                                right
                                    ? 'border-jalan shadow-[0_7px_0_var(--color-jalan)]'
                                    : wrong
                                      ? 'animate-goyang border-besi'
                                      : picked === index
                                        ? 'border-tinta shadow-[0_7px_0_var(--color-besi)]'
                                        : 'border-white shadow-[0_7px_0_var(--color-besi)] active:translate-y-1.5 active:shadow-none'
                            }`}
                        >
                            <span
                                className={`flex size-full items-center justify-center ${isLong ? 'gap-3 max-sm:justify-start sm:flex-col' : 'flex-col'} ${wrong ? 'opacity-35' : ''}`}
                            >
                                <Face card={card} />
                                {card.kind === 'picture' && (
                                    <span
                                        lang="en"
                                        className={`font-display leading-tight font-bold ${card.word.length > 12 ? 'text-base sm:text-xl' : 'text-xl sm:text-2xl'} ${right ? '' : 'invisible'}`}
                                    >
                                        {card.word}
                                    </span>
                                )}
                            </span>
                            {(right || wrong) && <Mark right={right} />}
                        </button>
                    );
                })}
            </div>
            {isListening && !solved && (
                <div className="flex justify-center">
                    <GoButton
                        disabled={picked === null || tried.includes(picked)}
                        onClick={() => picked !== null && onAnswer(picked)}
                    >
                        Sudah pas
                    </GoButton>
                </div>
            )}
        </>
    );
}

/** Past this many characters a text no longer fits a narrow card on a phone. */
const LONG = 11;

const COLUMNS: Record<number, string> = {
    2: 'max-w-3xl grid-cols-2',
    3: 'max-w-4xl grid-cols-3',
    4: 'max-w-4xl grid-cols-2 sm:grid-cols-4',
};

function describe(card: Card): string {
    switch (card.kind) {
        case 'number':
            return String(card.value);
        case 'items':
            return `${card.label && `${card.label}: `}${card.count} ${ITEM_WORDS[card.item]}`;
        case 'pair':
            return `${card.left} dan ${card.right} ${ITEM_WORDS[card.item]}`;
        case 'shape':
            return card.label ?? `${SHAPE_WORDS[card.shape]} ${COLOR_WORDS[card.color]}`;
        case 'picture':
            return card.word;
        case 'word':
        case 'meaning':
            return card.text;
    }
}

export function Face({ card }: { card: Card }) {
    switch (card.kind) {
        case 'number':
            return <span className="font-display text-6xl leading-none font-extrabold sm:text-8xl">{card.value}</span>;
        case 'items':
            return (
                <>
                    {card.label && <span className="mb-2 text-base font-bold sm:text-xl">{card.label}</span>}
                    <span className="grid w-full max-w-72 grow grid-cols-3 content-center justify-items-center gap-1.5">
                        {Array.from({ length: card.count }, (_, index) => (
                            <ItemArt key={index} item={card.item} className={card.large ? 'w-full' : 'w-[68%]'} />
                        ))}
                    </span>
                </>
            );
        case 'pair':
            return (
                <span className="flex w-full grow flex-col gap-2 sm:flex-row">
                    <Basket item={card.item} count={card.left} />
                    <Basket item={card.item} count={card.right} />
                </span>
            );
        case 'shape':
            return (
                <>
                    <ShapeArt
                        shape={card.shape}
                        color={card.color}
                        className={card.small ? 'size-9 sm:size-12' : 'size-16 sm:size-24'}
                    />
                    {card.label && <span className="mt-2 text-base font-bold sm:text-xl">{card.label}</span>}
                </>
            );
        case 'picture':
            return <PictureArt picture={card.picture} className="h-full max-h-24 w-full sm:max-h-36" />;
        case 'word':
        case 'meaning':
            return (
                <>
                    <Ear />
                    <span
                        lang={card.kind === 'word' ? 'en' : undefined}
                        className={`font-display text-xl leading-tight font-bold text-balance ${
                            card.text.length > 14 ? 'max-sm:text-left sm:text-2xl' : 'sm:text-3xl'
                        }`}
                    >
                        {card.text}
                    </span>
                </>
            );
    }
}

function Ear() {
    return (
        <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="size-9 shrink-0 sm:size-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h5l7-6v20l-7-6H5Z" fill="currentColor" />
            <path d="M21 11c2 3 2 7 0 10m4-14c4 5 4 13 0 18" />
        </svg>
    );
}

function Basket({ item, count }: { item: Extract<Card, { kind: 'pair' }>['item']; count: number }) {
    return (
        <span className="grid min-h-20 flex-1 grid-cols-3 content-center justify-items-center gap-1 rounded-xl border-3 border-kayu bg-[#f6dfc4] p-1.5">
            {Array.from({ length: count }, (_, index) => (
                <ItemArt key={index} item={item} className="w-full max-w-10" />
            ))}
        </span>
    );
}

function Mark({ right }: { right: boolean }) {
    return (
        <span
            aria-hidden="true"
            className={`absolute -top-4 -right-3 flex size-11 items-center justify-center rounded-full text-white ${right ? 'animate-muncul bg-jalan' : 'bg-besi'}`}
        >
            <svg
                viewBox="0 0 24 24"
                className="size-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d={right ? 'm5 13 5 5 9-12' : 'm6 6 12 12M18 6 6 18'} />
            </svg>
        </span>
    );
}
