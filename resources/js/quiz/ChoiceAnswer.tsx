import { COLOR_WORDS, ITEM_WORDS, ItemArt, SHAPE_WORDS, ShapeArt } from '@/components/art';
import type { Card, Choice } from '@/types';

interface Props {
    interaction: Choice;
    tried: number[];
    solved: boolean;
    onAnswer: (choice: number) => void;
}

export function ChoiceAnswer({ interaction: { cards, correct }, tried, solved, onAnswer }: Props) {
    return (
        <div
            className="mx-auto grid gap-3 sm:gap-5"
            style={{ gridTemplateColumns: `repeat(${cards.length}, minmax(0, ${cards.length === 2 ? 400 : 300}px))` }}
        >
            {cards.map((card, index) => {
                const wrong = tried.includes(index);
                const right = solved && index === correct;

                return (
                    <button
                        key={index}
                        type="button"
                        disabled={solved || wrong}
                        onClick={() => onAnswer(index)}
                        aria-label={describe(card)}
                        className={`relative flex min-h-24 flex-col items-center justify-center rounded-kartu border-4 bg-white p-3 transition-[translate,box-shadow] duration-75 sm:min-h-38 ${
                            right
                                ? 'border-jalan shadow-[0_7px_0_var(--color-jalan)]'
                                : wrong
                                  ? 'animate-goyang border-besi'
                                  : 'border-white shadow-[0_7px_0_var(--color-besi)] active:translate-y-1.5 active:shadow-none'
                        }`}
                    >
                        <span
                            className={`flex size-full flex-col items-center justify-center ${wrong ? 'opacity-35' : ''}`}
                        >
                            <Face card={card} />
                        </span>
                        {(right || wrong) && <Mark right={right} />}
                    </button>
                );
            })}
        </div>
    );
}

function describe(card: Card): string {
    switch (card.kind) {
        case 'number':
            return String(card.value);
        case 'items':
            return `${card.label}: ${card.count} ${ITEM_WORDS[card.item]}`;
        case 'pair':
            return `${card.left} dan ${card.right} ${ITEM_WORDS[card.item]}`;
        case 'shape':
            return card.label ?? `${SHAPE_WORDS[card.shape]} ${COLOR_WORDS[card.color]}`;
    }
}

function Face({ card }: { card: Card }) {
    switch (card.kind) {
        case 'number':
            return <span className="font-display text-6xl leading-none font-extrabold sm:text-8xl">{card.value}</span>;
        case 'items':
            return (
                <>
                    <span className="mb-2 text-base font-bold sm:text-xl">{card.label}</span>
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
                    <ShapeArt shape={card.shape} color={card.color} className="size-16 sm:size-24" />
                    {card.label && <span className="mt-2 text-base font-bold sm:text-xl">{card.label}</span>}
                </>
            );
    }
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
