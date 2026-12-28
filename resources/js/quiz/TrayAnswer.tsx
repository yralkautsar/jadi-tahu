import type { ReactNode } from 'react';
import { useRef, useState } from 'react';

import { COLOR_WORDS, ITEM_WORDS, ItemArt, SHAPE_WORDS, ShapeArt } from '@/components/art';
import { GoButton } from '@/components/controls';
import { sound } from '@/lib/sound';
import { speak } from '@/lib/speech';
import { TenBox } from '@/quiz/Stage';
import type { Fill, Sort } from '@/types';

type Zone = 'tray' | 'container';

interface Props {
    interaction: Fill | Sort;
    mistakes: number;
    solved: boolean;
    onAnswer: (placed: number[]) => void;
}

const SHAPE_SIZES = ['size-12', 'size-15', 'size-18'];

/** Drag things between two places. A tap, or Enter on the keyboard, moves them too. */
export function TrayAnswer({ interaction, mistakes, solved, onAnswer }: Props) {
    const [placed, setPlaced] = useState<number[]>([]);
    const root = useRef<HTMLDivElement>(null);

    const isFill = interaction.kind === 'fill';
    const amount = isFill ? interaction.supply : interaction.tokens.length;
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
            speak(String(have + next.length));
        }

        if (byKeyboard) {
            requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-token="${index}"]`)?.focus());
        }
    }

    function token(index: number, zone: Zone) {
        const shape = isFill ? null : interaction.tokens[index];

        return (
            <Movable
                key={index}
                index={index}
                zone={zone}
                disabled={solved}
                label={
                    shape
                        ? `${SHAPE_WORDS[shape.shape]} ${COLOR_WORDS[shape.color]}`
                        : ITEM_WORDS[(interaction as Fill).item]
                }
                onMove={move}
            >
                {shape ? (
                    <span className="flex size-18 items-center justify-center">
                        <span style={{ rotate: `${shape.turn}deg` }}>
                            <ShapeArt shape={shape.shape} color={shape.color} className={SHAPE_SIZES[shape.size]} />
                        </span>
                    </span>
                ) : (
                    <ItemArt item={(interaction as Fill).item} className="size-13 sm:size-16" />
                )}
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
