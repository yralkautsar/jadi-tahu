import { Head, Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

import { BIG_BUTTON, CloseButton, GO, SpeakButton } from '@/components/controls';
import { SiTahu } from '@/components/SiTahu';
import { StickerArt } from '@/components/StickerArt';
import { speak, stopSpeaking } from '@/lib/speech';
import { PLACES } from '@/lib/places';
import { type Sticker, stickerFor } from '@/lib/stickers';
import type { Child, TopicSlug } from '@/types';

interface Slot {
    topic: TopicSlug;
    title: string;
    level: number;
    earned: boolean;
}

export default function Stickers({ child, slots }: { child: Child; slots: Slot[] }) {
    const [open, setOpen] = useState<Sticker | null>(null);
    const topics = [...new Set(slots.map((slot) => slot.topic))];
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

                <div className="mt-5 grid gap-3 sm:gap-4 lg:grid-cols-5">
                    {topics.map((topic) => (
                        <section
                            key={topic}
                            aria-label={PLACES[topic].name}
                            className="rounded-kartu p-3"
                            style={{ background: PLACES[topic].sky }}
                        >
                            <h2 className="font-display text-xl leading-none font-bold lg:text-center">
                                {PLACES[topic].name}
                            </h2>
                            <p className="mt-1 leading-tight lg:text-center">
                                {slots.find((slot) => slot.topic === topic)?.title}
                            </p>
                            <ul className="mt-3 grid grid-cols-3 gap-2 lg:grid-cols-1">
                                {slots
                                    .filter((slot) => slot.topic === topic)
                                    .map((slot) => (
                                        <Slot key={slot.level} slot={slot} onOpen={setOpen} />
                                    ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </main>

            {open && <Detail key={open.animal} sticker={open} onClose={() => setOpen(null)} />}
        </div>
    );
}

function Slot({ slot: { topic, level, earned }, onOpen }: { slot: Slot; onOpen: (sticker: Sticker) => void }) {
    const sticker = stickerFor(topic, level);

    if (!earned) {
        return (
            <li className="flex flex-col items-center p-1 text-center">
                <StickerArt animal={sticker.animal} look="locked" className="aspect-square w-full max-w-28" />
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
                <StickerArt animal={sticker.animal} className="aspect-square w-full max-w-32" />
                <span className="mt-1 font-display text-lg leading-tight font-bold sm:text-xl">{sticker.name}</span>
            </button>
        </li>
    );
}

function Detail({ sticker: { animal, name, fact }, onClose }: { sticker: Sticker; onClose: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const task = `Giliranmu! Ceritakan ciri-ciri ${name.toLowerCase()}. Lihat badannya, warnanya, dan kepalanya.`;

    useEffect(() => {
        dialog.current?.showModal();
        speak(`${name}. ${fact}`);

        return stopSpeaking;
    }, [name, fact]);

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
                    animal={animal}
                    className="mx-auto aspect-square w-full max-w-44 animate-muncul [--tepi-stiker:5px] sm:max-w-none"
                />
                <div>
                    <div className="flex items-center gap-4">
                        <SpeakButton text={`${name}. ${fact}`} />
                        <h2 className="font-display text-4xl leading-none font-extrabold sm:text-5xl">{name}</h2>
                    </div>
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
