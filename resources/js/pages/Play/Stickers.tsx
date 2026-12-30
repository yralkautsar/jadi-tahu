import { Head, Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

import { BIG_BUTTON, CloseButton, GO, SpeakButton } from '@/components/controls';
import { SiTahu } from '@/components/SiTahu';
import { StickerArt } from '@/components/StickerArt';
import { describeTask, stickerTexts } from '@/lib/spoken';
import { speak, stopSpeaking } from '@/lib/speech';
import { PLACES, SUBJECTS, type SubjectSlug } from '@/lib/places';
import { type Sticker, stickerFor } from '@/lib/stickers';
import type { Child, TopicSlug } from '@/types';

interface Slot {
    topic: TopicSlug;
    title: string;
    level: number;
    earned: boolean;
    retired: boolean;
}

export default function Stickers({ child, slots }: { child: Child; slots: Slot[] }) {
    const [open, setOpen] = useState<Sticker | null>(null);
    const retired = slots.filter((slot) => slot.retired);
    const earned = slots.filter((slot) => slot.earned).length;

    return (
        <div className="min-h-dvh bg-kabut">
            <Head title="Album stiker" />

            <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 pt-4 sm:px-6">
                <h1 className="font-display text-3xl leading-none font-extrabold text-balance sm:text-5xl">
                    Album {child.name}
                </h1>
                <Link href={`/main/${child.id}`} className={`${BIG_BUTTON} ${GO}`}>
                    Main
                </Link>
            </header>

            <main className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6">
                <p className="text-xl">
                    {earned === 0
                        ? 'Selesaikan satu babak untuk membuka stiker pertama.'
                        : `${earned} dari ${slots.length} stiker sudah terbuka. Sentuh stikernya untuk cari tahu.`}
                </p>

                {(Object.keys(SUBJECTS) as SubjectSlug[]).map((subject) => (
                    <section key={subject} aria-labelledby={subject} className="mt-7">
                        <h2 id={subject} className="font-display text-2xl leading-none font-extrabold sm:text-3xl">
                            {SUBJECTS[subject].title}, stiker {SUBJECTS[subject].stickers}
                        </h2>
                        <div className="mt-3 grid gap-3 sm:gap-4 lg:grid-cols-5">
                            <Pages
                                slots={slots.filter((slot) => !slot.retired && PLACES[slot.topic].subject === subject)}
                                onOpen={setOpen}
                            />
                        </div>
                    </section>
                ))}

                {retired.length > 0 && (
                    <section aria-labelledby="topik-lama" className="mt-7">
                        <h2 id="topik-lama" className="font-display text-2xl leading-none font-extrabold sm:text-3xl">
                            Stiker dari topik lama
                        </h2>
                        <div className="mt-3 grid gap-3 sm:gap-4 lg:grid-cols-5">
                            <Pages slots={retired} onOpen={setOpen} />
                        </div>
                    </section>
                )}
            </main>

            {open && <Detail key={open.picture} sticker={open} onClose={() => setOpen(null)} />}
        </div>
    );
}

/** One column per topic. */
function Pages({ slots, onOpen }: { slots: Slot[]; onOpen: (sticker: Sticker) => void }) {
    return [...new Set(slots.map((slot) => slot.topic))].map((topic) => (
        <Page key={topic} topic={topic} slots={slots.filter((slot) => slot.topic === topic)} onOpen={onOpen} />
    ));
}

function Page({ topic, slots, onOpen }: { topic: TopicSlug; slots: Slot[]; onOpen: (sticker: Sticker) => void }) {
    const { name, sky } = PLACES[topic];

    return (
        <section aria-label={name} className="rounded-kartu p-3" style={{ background: sky }}>
            <h3 className="font-display text-xl leading-none font-bold lg:text-center">{name}</h3>
            <p className="mt-1 leading-tight lg:text-center">{slots[0]?.title}</p>
            <ul className="mt-3 grid grid-cols-3 gap-2 lg:grid-cols-1">
                {slots.map((slot) => (
                    <Slot key={slot.level} slot={slot} onOpen={onOpen} />
                ))}
            </ul>
        </section>
    );
}

function Slot({ slot: { topic, level, earned }, onOpen }: { slot: Slot; onOpen: (sticker: Sticker) => void }) {
    const sticker = stickerFor(topic, level);

    if (!earned) {
        return (
            <li className="flex flex-col items-center p-1 text-center">
                <StickerArt picture={sticker.picture} look="locked" className="aspect-square w-full max-w-28" />
                <span className="mt-1 text-base leading-tight">Babak {level}</span>
            </li>
        );
    }

    return (
        <li className="flex">
            <button
                type="button"
                onClick={() => onOpen(sticker)}
                className="flex w-full flex-col items-center p-1 transition-transform active:scale-95"
            >
                <StickerArt picture={sticker.picture} className="aspect-square w-full max-w-32" />
                <span className="mt-1 font-display text-lg leading-tight font-bold sm:text-xl">{sticker.name}</span>
                {sticker.meaning && <span className="leading-tight">{sticker.meaning}</span>}
            </button>
        </li>
    );
}

function Detail({ sticker, onClose }: { sticker: Sticker; onClose: () => void }) {
    const { picture, name, meaning, fact } = sticker;
    const dialog = useRef<HTMLDialogElement>(null);
    const task = describeTask(sticker);

    useEffect(() => {
        dialog.current?.showModal();
        speak(...stickerTexts(sticker));

        return stopSpeaking;
    }, [sticker]);

    return (
        <dialog
            ref={dialog}
            aria-label={name}
            onClose={onClose}
            className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-kartu bg-langit p-5 text-tinta backdrop:bg-tinta/70 sm:p-8"
        >
            <CloseButton
                aria-label="Tutup"
                onClick={() => dialog.current?.close()}
                className="absolute top-3 right-3"
            />
            <div className="grid items-center gap-5 sm:grid-cols-[2fr_3fr] sm:gap-8">
                <StickerArt
                    picture={picture}
                    className="mx-auto aspect-square w-full max-w-44 animate-muncul [--tepi-stiker:5px] sm:max-w-none"
                />
                <div>
                    <div className="flex items-center gap-4">
                        <SpeakButton text={stickerTexts(sticker)} />
                        <h2 className="font-display text-4xl leading-none font-extrabold sm:text-5xl">{name}</h2>
                    </div>
                    {meaning && <p className="mt-3 font-display text-2xl leading-none font-bold">{meaning}</p>}
                    <p className="mt-4 text-xl leading-snug sm:text-2xl">{fact}</p>
                </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-kartu bg-white p-4 sm:mt-8 sm:flex-nowrap">
                <SiTahu mood="bertanya" className="w-14 shrink-0 sm:w-20" />
                <SpeakButton text={task} className="sm:order-last" />
                <p className="grow text-lg leading-snug font-bold sm:text-xl">{task}</p>
            </div>
        </dialog>
    );
}
