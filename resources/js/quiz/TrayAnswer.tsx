import type { ReactNode } from 'react';
import { useRef, useState } from 'react';

import { COLOR_WORDS, ITEM_WORDS, ItemArt, SHAPE_WORDS, ShapeArt } from '@/components/art';
import { PictureArt } from '@/components/things';
import { GoButton } from '@/components/controls';
import { sound } from '@/lib/sound';
import { countAloud, english } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import { TenBox } from '@/quiz/Stage';
import type { Fill, Gather, Sort } from '@/types';

type Zone = 'tray' | 'container';

interface Props {
    interaction: Fill | Sort | Gather;
    inEnglish: boolean;
    mistakes: number;
    solved: boolean;
    onAnswer: (placed: number[]) => void;
}

const SHAPE_SIZES = ['size-12', 'size-15', 'size-18'];

/** Drag things between two places. A tap, or Enter on the keyboard, moves them too. */
export function TrayAnswer({ interaction, inEnglish, mistakes, solved, onAnswer }: Props) {
    const [placed, setPlaced] = useState<number[]>([]);
    const root = useRef<HTMLDivElement>(null);

    const isFill = interaction.kind === 'fill';
    const amount = isFill
        ? interaction.supply
        : interaction.kind === 'sort'
          ? interaction.tokens.length
          : interaction.pictures.length;
    const have = isFill ? interaction.have : 0;
    const waiting = Array.from({ length: amount }, (_, index) => index).filter((index) => !placed.includes(index));

    function move(index: number, to: Zone, byKeyboard = false) {
        const next = placed.filter((other) => other !== index);

        if (to === 'container') {
            next.push(index);
        }

        setPlaced(next);
        sound.tap();

        if (isFill && to === 'container') {
            speak(countAloud(have + next.length, inEnglish));
        } else if (interaction.kind === 'gather') {
            speak(english(interaction.pictures[index]!.word));
        }

        if (byKeyboard) {
            requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-token="${index}"]`)?.focus());
        }
    }

    function token(index: number, zone: Zone) {
        const { label, art } = thing(interaction, index);

        return (
            <Movable key={index} index={index} zone={zone} disabled={solved} label={label} onMove={move}>
                {art}
            </Movable>
        );
    }

    return (
        <div ref={root}>
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                <Place zone="tray" title={isFill ? interaction.from : 'Pilihan'}>
                    {waiting.map((index) => token(index, 'tray'))}
                </Place>
                <Place
                    zone="container"
                    title={interaction.into}
                    note={isFill && mistakes > 0 ? `Isinya sekarang ${have + placed.length}` : undefined}
                    solved={solved}
                >
                    {isFill && <Already item={interaction.item} count={have} />}
                    {placed.map((index) => token(index, 'container'))}
                </Place>
            </div>
            {!solved && (
                <div className="mt-6 flex justify-center">
                    <GoButton disabled={placed.length === 0} onClick={() => onAnswer(placed)}>
                        Sudah pas
                    </GoButton>
                </div>
            )}
        </div>
    );
}

function thing(interaction: Fill | Sort | Gather, index: number): { label: string; art: ReactNode } {
    if (interaction.kind === 'fill') {
        return {
            label: ITEM_WORDS[interaction.item],
            art: <ItemArt item={interaction.item} className="size-13 sm:size-16" />,
        };
    }

    if (interaction.kind === 'gather') {
        const { picture, word } = interaction.pictures[index]!;

        return { label: word, art: <PictureArt picture={picture} className="size-20 sm:size-24" /> };
    }

    const { shape, color, size, turn } = interaction.tokens[index]!;

    return {
        label: `${SHAPE_WORDS[shape]} ${COLOR_WORDS[color]}`,
        art: (
            <span className="flex size-18 items-center justify-center">
                <span style={{ rotate: `${turn}deg` }}>
                    <ShapeArt shape={shape} color={color} className={SHAPE_SIZES[size]} />
                </span>
            </span>
        ),
    };
}

function Already({ item, count }: { item: Fill['item']; count: number }) {
    if (count === 10) {
        return (
            <span
                className="rounded-xl border-4 border-kayu bg-[#f6dfc4] p-1.5"
                aria-label={`Sudah ada 10 ${ITEM_WORDS[item]}`}
                role="img"
            >
                <TenBox item={item} />
            </span>
        );
    }

    return Array.from({ length: count }, (_, index) => (
        <span key={`have-${index}`} role="img" aria-label={`${ITEM_WORDS[item]}, sudah ada`}>
            <ItemArt item={item} className="size-13 sm:size-16" />
        </span>
    ));
}

interface PlaceProps {
    zone: Zone;
    title: string;
    note?: string;
    solved?: boolean;
    children: ReactNode;
}

function Place({ zone, title, note, solved = false, children }: PlaceProps) {
    const isContainer = zone === 'container';

    return (
        <section
            data-zone={zone}
            aria-label={title}
            className={`min-h-36 rounded-kartu sm:min-h-60 p-4 ${
                isContainer
                    ? `border-4 bg-white ${solved ? 'border-jalan' : 'border-dashed border-tinta'}`
                    : 'border-4 border-transparent bg-white/55'
            }`}
        >
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
                <h2 className="font-display text-2xl leading-tight font-bold">{title}</h2>
                {note && <p className="text-lg font-bold">{note}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-2">{children}</div>
        </section>
    );
}

interface MovableProps {
    index: number;
    zone: Zone;
    label: string;
    disabled: boolean;
    onMove: (index: number, to: Zone, byKeyboard?: boolean) => void;
    children: ReactNode;
}

function Movable({ index, zone, label, disabled, onMove, children }: MovableProps) {
    const start = useRef<{ x: number; y: number } | null>(null);
    const dragged = useRef(false);
    const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
    const other: Zone = zone === 'tray' ? 'container' : 'tray';

    function release(event: React.PointerEvent) {
        start.current = null;
        setOffset(null);

        if (!dragged.current || event.type === 'pointercancel') {
            return;
        }

        const button = event.currentTarget;
        const target = document
            .elementsFromPoint(event.clientX, event.clientY)
            .filter((element) => !button.contains(element))
            .map((element) => element.closest<HTMLElement>('[data-zone]'))
            .find((element) => element !== null);

        if (target?.dataset.zone === other) {
            onMove(index, other);
        }
    }

    return (
        <button
            type="button"
            data-token={index}
            disabled={disabled}
            aria-label={`${label}, pindahkan`}
            onPointerDown={(event) => {
                start.current = { x: event.clientX, y: event.clientY };
                dragged.current = false;
                event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
                if (!start.current) {
                    return;
                }

                const next = { x: event.clientX - start.current.x, y: event.clientY - start.current.y };

                if (dragged.current || Math.hypot(next.x, next.y) > 8) {
                    dragged.current = true;
                    setOffset(next);
                }
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onClick={(event) => {
                // A drag ends in a click as well, and has already done its work.
                if (dragged.current) {
                    dragged.current = false;

                    return;
                }

                onMove(index, other, event.detail === 0);
            }}
            className={`touch-none rounded-xl ${offset ? 'relative z-20 scale-110' : ''}`}
            style={offset ? { translate: `${offset.x}px ${offset.y}px` } : undefined}
        >
            {children}
        </button>
    );
}
