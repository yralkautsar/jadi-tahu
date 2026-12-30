import { useState } from 'react';

import { PictureArt } from '@/components/things';
import { ITEM_WORDS, ItemArt, ObjectArt, ShapeArt } from '@/components/art';
import { sound } from '@/lib/sound';
import { countAloud, english } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import type { Cell, Group, Line, Scene } from '@/types';

interface Counted {
    key: string;
    worth: number;
}

interface StageProps {
    scene: Scene;
    inEnglish: boolean;
    /** The line that belongs in the empty speech bubble, once the child has found it. */
    found: string | null;
}

/** The picture a question is about. Touching an object pins its count on it, so counting stays visible. */
export function Stage({ scene, inEnglish, found }: StageProps) {
    const [counted, setCounted] = useState<Counted[]>([]);

    if (scene.kind === 'none') {
        return null;
    }

    if (scene.kind === 'talk') {
        return <Talk lines={scene.lines} found={found} />;
    }

    if (scene.kind === 'sequence') {
        return (
            <Panel>
                <Sequence cells={scene.cells} />
            </Panel>
        );
    }

    if (scene.kind === 'shape' || scene.kind === 'object' || scene.kind === 'picture') {
        return (
            <Panel>
                <div className="flex justify-center">
                    {scene.kind === 'shape' ? (
                        <ShapeArt shape={scene.shape} color={scene.color ?? 1} className="size-32 sm:size-40" />
                    ) : scene.kind === 'object' ? (
                        <ObjectArt name={scene.name} className="size-28 sm:size-40" />
                    ) : (
                        <PictureArt picture={scene.picture} className="size-32 sm:size-40" />
                    )}
                </div>
            </Panel>
        );
    }

    function count(key: string, worth: number) {
        const already = counted.findIndex((entry) => entry.key === key);
        const next = already >= 0 ? counted.slice(0, already) : [...counted, { key, worth }];

        setCounted(next);
        sound.tap();

        if (already < 0) {
            speak(countAloud(total(next), inEnglish));
        }
    }

    function numberOn(key: string): number | null {
        const index = counted.findIndex((entry) => entry.key === key);

        return index < 0 ? null : total(counted.slice(0, index + 1));
    }

    return (
        <Panel>
            <div
                className={
                    scene.kind === 'rows' ? 'space-y-4' : 'flex flex-wrap items-end justify-center gap-x-10 gap-y-5'
                }
            >
                {scene.groups.map((group, index) => (
                    <Countables
                        key={index}
                        id={`${index}`}
                        group={group}
                        lined={scene.kind === 'rows'}
                        numberOn={numberOn}
                        onCount={count}
                    />
                ))}
            </div>
        </Panel>
    );
}

/** People who take turns to speak. A touched bubble says its line again. */
function Talk({ lines, found }: { lines: Line[]; found: string | null }) {
    return (
        <ol className="mx-auto flex w-full max-w-3xl flex-col gap-3">
            {lines.map(({ who, text }, index) => {
                const line = text ?? found;
                const isRight = who !== lines[0]?.who;

                return (
                    <li key={index} className={`flex items-end gap-2 sm:gap-3 ${isRight ? 'flex-row-reverse' : ''}`}>
                        <PictureArt
                            picture={{ thing: who, paint: null, small: false }}
                            className="size-16 shrink-0 sm:size-22"
                        />
                        {line === null ? (
                            <span className="flex min-h-14 min-w-28 items-center justify-center rounded-kartu border-4 border-dashed border-tinta bg-white/70 px-5 font-display text-3xl font-extrabold">
                                ?
                            </span>
                        ) : (
                            <button
                                type="button"
                                lang="en"
                                onClick={() => speak(english(line))}
                                className={`min-h-14 rounded-kartu border-4 bg-white px-5 py-2 text-left font-display text-xl leading-tight font-bold transition-transform active:scale-95 sm:text-3xl ${
                                    text === null ? 'animate-muncul border-jalan' : 'border-white'
                                } ${isRight ? 'rounded-br-none' : 'rounded-bl-none'}`}
                            >
                                {line}
                            </button>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}

function total(counted: Counted[]): number {
    return counted.reduce((sum, entry) => sum + entry.worth, 0);
}

function Panel({ children }: { children: React.ReactNode }) {
    return <div className="rounded-kartu bg-white p-4 sm:p-6">{children}</div>;
}

interface CountablesProps {
    id: string;
    group: Group;
    lined: boolean;
    numberOn: (key: string) => number | null;
    onCount: (key: string, worth: number) => void;
}

function Countables({ id, group, lined, numberOn, onCount }: CountablesProps) {
    const columns = lined ? 10 : Math.min(5, group.count);
    const word = ITEM_WORDS[group.item];

    if (group.boxed) {
        return (
            <button
                type="button"
                onClick={() => onCount(id, group.count)}
                aria-label={`Kotak berisi ${group.count} ${word}`}
                className="relative rounded-xl border-4 border-kayu bg-[#f6dfc4] p-2"
            >
                <TenBox item={group.item} />
                <Pin value={numberOn(id)} />
            </button>
        );
    }

    return (
        <div>
            {group.label && <p className="mb-2 text-lg font-bold">{group.label}</p>}
            <div
                className="grid justify-items-center gap-1.5 sm:gap-2"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, ${lined ? '72px' : 'max-content'}))` }}
            >
                {Array.from({ length: group.count }, (_, index) => {
                    const key = `${id}-${index}`;
                    const size = lined
                        ? 'aspect-square w-full'
                        : group.count > 5
                          ? 'size-12 sm:size-16'
                          : 'size-13 sm:size-22';

                    if (index >= group.count - group.leaving) {
                        return (
                            <span key={key} className={`${size} -translate-y-4 rotate-12 opacity-35`}>
                                <ItemArt item={group.item} className="size-full" />
                            </span>
                        );
                    }

                    return (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onCount(key, 1)}
                            aria-label={`${word} ${index + 1}`}
                            className={`relative rounded-xl transition-transform active:scale-90 ${size}`}
                        >
                            <ItemArt item={group.item} className="size-full" />
                            <Pin value={numberOn(key)} />
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

function Pin({ value }: { value: number | null }) {
    if (value === null) {
        return null;
    }

    return (
        <span className="pointer-events-none absolute inset-0 m-auto flex size-8 animate-muncul items-center justify-center rounded-full bg-tinta font-display text-lg leading-none font-bold text-white sm:size-9 sm:text-xl">
            {value}
        </span>
    );
}

export function TenBox({ item }: { item: Group['item'] }) {
    return (
        <span className="grid grid-cols-5 gap-1">
            {Array.from({ length: 10 }, (_, index) => (
                <ItemArt key={index} item={item} className="size-8 sm:size-10" />
            ))}
        </span>
    );
}

function Sequence({ cells }: { cells: Cell[] }) {
    return (
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {cells.map((cell, index) => (
                <span
                    key={index}
                    className={`flex size-13 items-center justify-center rounded-xl border-3 border-tinta p-2 font-display text-3xl leading-none font-bold sm:size-20 sm:text-5xl ${
                        cell.kind === 'blank' ? 'border-dashed bg-kabut' : ''
                    }`}
                >
                    {cell.kind === 'shape' && <ShapeArt shape={cell.shape} color={cell.color} className="size-full" />}
                    {cell.kind === 'number' && cell.value}
                    {cell.kind === 'blank' && '?'}
                </span>
            ))}
        </div>
    );
}
