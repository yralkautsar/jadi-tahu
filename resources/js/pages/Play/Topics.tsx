import { Head, Link, router, usePage, useRemember } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';

import { ItemArt, ShapeArt } from '@/components/art';
import { SpeakButton } from '@/components/controls';
import { HOVERS, Mound } from '@/components/Mound';
import { Scene } from '@/components/Scene';
import { SiTahu } from '@/components/SiTahu';
import { StickerArt } from '@/components/StickerArt';
import { sound } from '@/lib/sound';
import { PictureArt } from '@/components/things';
import { GREETING, topicTexts } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import { PLACES, SUBJECTS, type SubjectSlug } from '@/lib/places';
import { stickerFor } from '@/lib/stickers';
import type { Child, RoundStatus, TopicSlug } from '@/types';

interface Topic {
    topic: TopicSlug;
    title: string;
    rounds: RoundStatus[];
}

interface Props {
    child: Child;
    topics: Topic[];
    /** Stickers from retired topics, which the album still shows. */
    keptStickers: number;
    siblings: boolean;
}

const ACTIONS: Record<RoundStatus, string> = {
    locked: 'terkunci',
    open: 'main',
    in_progress: 'lanjutkan',
    done: 'main lagi',
};

const PILL = 'flex min-h-12 items-center rounded-full bg-white px-3.5 sm:px-5';

export default function Topics({ child, topics, keptStickers, siblings }: Props) {
    const asked = new URLSearchParams(usePage().url.split('?')[1]).get('topik');
    const [active, setActive] = useRemember<TopicSlug>(startingTopic(topics, asked), 'topic');
    const [opening, setOpening] = useState<number | null>(null);

    const current = topics.find(({ topic }) => topic === active) ?? topics[0]!;
    const { subject, meaning } = PLACES[current.topic];
    const inSubject = topics.filter(({ topic }) => PLACES[topic].subject === subject);
    const next = current.rounds.findIndex((status) => status === 'open' || status === 'in_progress');
    const greeting = `Halo, ${child.name}! Mau cari tahu apa?`;
    const earned = topics.flatMap(({ rounds }) => rounds).filter((status) => status === 'done').length;

    function visit({ topic, title }: Topic) {
        setActive(topic);
        sound.tap();
        speak(...topicTexts(title, PLACES[topic].meaning));
    }

    function change(to: SubjectSlug) {
        setActive(
            startingTopic(
                topics.filter(({ topic }) => PLACES[topic].subject === to),
                null,
            ),
        );
        sound.tap();
        speak(SUBJECTS[to].title);
    }

    function play(level: number) {
        router.post(
            `/main/${child.id}/${current.topic}/${level}`,
            {},
            { onStart: () => setOpening(level), onFinish: () => setOpening(null) },
        );
    }

    return (
        <div className="isolate flex min-h-dvh flex-col">
            <Head title="Pilih babak" />
            <Scene key={current.topic} topic={current.topic} />

            <header className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3 px-4 pt-4 sm:px-6 pendek:flex-nowrap pendek:pt-2">
                <div className="flex items-center gap-3">
                    <SiTahu mood="senang" className="w-12 shrink-0 sm:w-16 pendek:w-11" />
                    <div className="flex items-center gap-3 rounded-kartu bg-white py-1.5 pr-1.5 pl-4 max-sm:hidden pendek:hidden">
                        <p className="text-lg leading-tight font-bold sm:text-xl">{greeting}</p>
                        <SpeakButton text={GREETING} />
                    </div>
                </div>
                <nav className="flex flex-wrap gap-2 font-bold sm:text-lg">
                    <Link href={`/main/${child.id}/stiker`} className={PILL}>
                        Album, {earned + keptStickers} dari {topics.length * 3 + keptStickers}
                    </Link>
                    {siblings && (
                        <Link href="/main" className={PILL}>
                            Ganti anak
                        </Link>
                    )}
                    <Link href="/orangtua" className={PILL}>
                        Orang tua
                    </Link>
                </nav>
            </header>

            <div
                role="group"
                aria-label="Pelajaran"
                className="mx-auto mt-3 flex rounded-full bg-white p-1.5 pendek:absolute pendek:top-1.5 pendek:left-22 pendek:mt-0"
            >
                {(Object.keys(SUBJECTS) as SubjectSlug[]).map((slug) => (
                    <button
                        key={slug}
                        type="button"
                        aria-pressed={slug === subject}
                        onClick={() => change(slug)}
                        className="min-h-12 rounded-full px-5 font-display text-lg leading-none font-bold transition-transform active:scale-95 aria-pressed:bg-tinta aria-pressed:text-white sm:text-xl pendek:min-h-11 pendek:px-3 pendek:text-base"
                    >
                        {SUBJECTS[slug].title}
                    </button>
                ))}
            </div>

            <main className="flex grow flex-col px-4 sm:px-6">
                <h1 className="huruf-besar mt-3 text-center text-4xl sm:text-7xl pendek:mt-0 pendek:text-3xl">
                    {current.title}
                </h1>
                {meaning && (
                    <p className="mt-2 text-center font-display text-xl leading-none font-bold sm:mt-3 sm:text-3xl pendek:hidden">
                        {meaning}
                    </p>
                )}

                <ol
                    key={current.topic}
                    className="mx-auto grid w-full max-w-md grow content-center py-2 sm:max-w-6xl sm:grid-cols-3 sm:items-end sm:gap-4 sm:pb-8 pendek:py-0"
                >
                    {current.rounds.map((status, index) => (
                        <Round
                            key={index}
                            topic={current.topic}
                            level={index + 1}
                            status={status}
                            isNext={index === next}
                            disabled={opening !== null}
                            opening={opening === index + 1}
                            onPlay={() => play(index + 1)}
                        />
                    ))}
                </ol>
            </main>

            <nav aria-label="Topik" className="sticky bottom-0 z-10 px-2 pb-3 sm:pb-4 pendek:pb-1.5">
                <ul className="mx-auto flex w-fit max-w-full gap-1 rounded-[28px] bg-white p-2 sm:gap-2 pendek:p-1">
                    {inSubject.map((topic) => (
                        <li key={topic.topic}>
                            <button
                                type="button"
                                aria-label={topic.title}
                                aria-current={topic.topic === active}
                                onClick={() => visit(topic)}
                                className="flex w-16 flex-col items-center gap-1.5 rounded-[20px] border-4 border-transparent p-1 pb-1.5 transition-transform pendek:gap-1 pendek:p-0.5 active:scale-95 aria-current:border-tinta sm:w-30"
                                style={{ background: PLACES[topic.topic].sky }}
                            >
                                <span className="flex h-10 items-center justify-center sm:h-12 pendek:h-8 pendek:scale-75">
                                    {SIGNS[topic.topic]}
                                </span>
                                <span className="flex gap-1">
                                    {topic.rounds.map((status, index) => (
                                        <span
                                            key={index}
                                            className={`size-3 rounded-full border-2 border-tinta ${status === 'done' ? 'bg-tinta' : 'bg-white'}`}
                                        />
                                    ))}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}

/** The topic the child just came from, or else the first one with something left to do. */
function startingTopic(topics: Topic[], asked: string | null): TopicSlug {
    const found =
        topics.find(({ topic }) => topic === asked) ??
        topics.find(({ rounds }) => rounds.includes('in_progress')) ??
        topics.find(({ rounds }) => rounds.includes('open')) ??
        topics[0]!;

    return found.topic;
}

interface RoundProps {
    topic: TopicSlug;
    level: number;
    status: RoundStatus;
    isNext: boolean;
    disabled: boolean;
    opening: boolean;
    onPlay: () => void;
}

/** On a phone the three spots zigzag down the screen, on a wide screen they stand in a row. */
function Round({ topic, level, status, isNext, disabled, opening, onPlay }: RoundProps) {
    const { picture, name } = stickerFor(topic, level);
    const locked = status === 'locked';
    const done = status === 'done';

    return (
        <li className="-mt-14 w-[50%] first:mt-0 even:justify-self-end sm:mt-0 sm:w-full sm:even:translate-y-6 pendek:even:translate-y-0">
            <button
                type="button"
                disabled={disabled || locked}
                onClick={onPlay}
                aria-label={`Babak ${level}, ${done ? `stiker ${name}, ` : ''}${ACTIONS[status]}`}
                className="mx-auto flex w-full max-w-80 flex-col pendek:max-w-38 items-center rounded-kartu transition-transform enabled:active:scale-95"
            >
                <StickerArt
                    picture={picture}
                    look={done ? 'open' : locked ? 'locked' : 'secret'}
                    className={`relative z-10 aspect-square w-[68%] sm:w-[76%] ${HOVERS.has(picture) ? '-translate-y-[9%]' : ''} ${isNext ? 'animate-ajak' : ''}`}
                />
                <Mound picture={picture} className="-mt-[22%] w-full" />
                <span
                    className={`relative z-10 -mt-7 flex min-h-12 items-center gap-2 rounded-full border-3 border-tinta px-4 font-display text-xl leading-none font-bold sm:text-2xl pendek:min-h-11 pendek:text-lg ${
                        locked ? 'bg-white' : done ? 'bg-white' : 'bg-jalan text-white'
                    }`}
                >
                    <StatusIcon status={status} />
                    {opening ? 'Membuka…' : `Babak ${level}`}
                </span>
            </button>
        </li>
    );
}

function StatusIcon({ status }: { status: RoundStatus }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0">
            {status === 'locked' && (
                <>
                    <path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="4" y="10.5" width="16" height="11" rx="2.5" fill="currentColor" />
                </>
            )}
            {(status === 'open' || status === 'in_progress') && (
                <path
                    d="M7 4.5v15L20 12Z"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
            )}
            {status === 'done' && (
                <path
                    d="M19 12a7 7 0 1 1-2.5-5.4M17 2v5h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            )}
        </svg>
    );
}

const SIGNS: Partial<Record<TopicSlug, ReactNode>> = {
    menghitung: <span className="font-display text-2xl leading-none font-extrabold sm:text-4xl">123</span>,
    membandingkan: (
        <span className="flex items-end gap-0.5">
            <ItemArt item="donat" className="size-8 sm:size-11" />
            <ItemArt item="donat" className="size-5 sm:size-7" />
        </span>
    ),
    menambah: <Bars d="M12 4v16M4 12h16" />,
    mengurangi: <Bars d="M4 12h16" />,
    'bentuk-pola': (
        <span className="flex gap-0.5">
            <ShapeArt shape="lingkaran" color={0} className="size-6 sm:size-9" />
            <ShapeArt shape="segitiga" color={2} className="size-6 sm:size-9" />
        </span>
    ),
    describing: <PictureArt picture={{ thing: 'elephant', paint: null, small: false }} className="size-9 sm:size-12" />,
    introductions: <PictureArt picture={{ thing: 'rani', paint: null, small: false }} className="size-10 sm:size-13" />,
    greetings: (
        <span
            lang="en"
            className="rounded-xl rounded-bl-none bg-white px-2 py-1 font-display text-xl leading-none font-extrabold sm:px-3 sm:text-3xl"
        >
            Hi!
        </span>
    ),
    shapes: (
        <span className="flex gap-0.5">
            <ShapeArt shape="bintang" color={2} className="size-6 sm:size-9" />
            <ShapeArt shape="persegi" color={1} className="size-6 sm:size-9" />
        </span>
    ),
    family: (
        <span className="flex items-end">
            <PictureArt picture={{ thing: 'mother', paint: null, small: false }} className="size-9 sm:size-12" />
            <PictureArt picture={{ thing: 'sister', paint: null, small: false }} className="-ml-2 size-9 sm:size-12\" />
        </span>
    ),
};

function Bars({ d }: { d: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-9 sm:size-12">
            <path d={d} stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        </svg>
    );
}
