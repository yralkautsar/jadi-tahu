import { Head, Link, router } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { BIG_BUTTON, Cross, GO, GoButton, PLAIN, ROUND_BUTTON, SpeakButton } from '@/components/controls';
import { Meet } from '@/components/Meet';
import { Scene } from '@/components/Scene';
import { type Mood, SiTahu } from '@/components/SiTahu';
import { StickerArt } from '@/components/StickerArt';
import { type Answer, isCorrect, useAnswerQueue } from '@/lib/answers';
import { sound } from '@/lib/sound';
import { PLACES } from '@/lib/places';
import { english, guessSticker, NOT_YET, questionTexts, stickerTexts } from '@/lib/spoken';
import { speak, stopSpeaking } from '@/lib/speech';
import { stickerFor } from '@/lib/stickers';
import { ArrangeAnswer } from '@/quiz/ArrangeAnswer';
import { ChoiceAnswer } from '@/quiz/ChoiceAnswer';
import { Stage } from '@/quiz/Stage';
import { TrayAnswer } from '@/quiz/TrayAnswer';
import type { Child, Progress, Question, TopicSlug, Word } from '@/types';

interface Props {
    child: Child;
    id: number;
    topic: TopicSlug;
    title: string;
    level: number;
    lastLevel: number;
    isReplay: boolean;
    total: number;
    /** What the round is about. Only English rounds have words. */
    words: Word[];
    progress: Progress;
}

const PRAISE = ['Benar!', 'Pas sekali!', 'Tepat!'];

/** The next round opens on this same page, so each round starts with fresh state. */
export default function Quiz(props: Props) {
    return <Round key={props.id} {...props} />;
}

function Round(props: Props) {
    const { child, id, topic, title, level, total, words, progress } = props;
    const [saved, setSaved] = useState(progress);
    const [before, setBefore] = useState(progress.answered);
    const [current, setCurrent] = useState(progress.question);
    const [hasMet, setHasMet] = useState(words.length === 0 || progress.answered > 0);
    const [solved, setSolved] = useState(false);
    const [mistakes, setMistakes] = useState<Answer[]>([]);
    const startedAt = useRef(0);
    const heading = useRef<HTMLHeadingElement>(null);
    const next = useRef<HTMLButtonElement>(null);

    const onSaved = useCallback((latest: Progress) => setSaved(latest), []);
    const { send, flush, failed } = useAnswerQueue(id, onSaved);

    const question = current?.content;
    const isSaved = saved.question?.id !== current?.id;
    const inEnglish = PLACES[topic].subject === 'bahasa-inggris';
    // One picture fits next to the text, which keeps the answers on the screen of a tablet.
    const isBeside = Boolean(question?.listen) && ['picture', 'shape', 'object'].includes(question!.scene.kind);
    const filled = before + (solved ? 1 : 0);

    useEffect(() => {
        startedAt.current = Date.now();

        if (question && hasMet) {
            speak(...questionTexts(question));
            heading.current?.focus({ preventScroll: true });
        }

        return stopSpeaking;
    }, [question, hasMet]);

    useEffect(() => {
        if (solved && isSaved) {
            next.current?.focus();
        }
    }, [solved, isSaved]);

    function answer(given: Answer) {
        if (!current || solved) {
            return;
        }

        const right = isCorrect(current.content, given);
        send({ question_id: current.id, elapsed_ms: Date.now() - startedAt.current, answer: given });

        if (right) {
            setSolved(true);
            sound.right();

            const words = rightWords(current.content);

            if (words) {
                speak(english(words));
            }
        } else {
            setMistakes([...mistakes, given]);
            sound.wrong();
            speak(NOT_YET, current.content.hint, ...questionTexts(current.content).slice(1));
        }
    }

    function advance() {
        setCurrent(saved.question);
        setBefore(saved.answered);
        setSolved(false);
        setMistakes([]);
        window.scrollTo({ top: 0 });
    }

    return (
        <div className="isolate flex min-h-dvh flex-col">
            <Scene topic={topic} calm={current !== null} />
            <Head title={`${title}, babak ${level}`} />

            <header className="px-4 pt-4 sm:px-6">
                <div className="mx-auto flex max-w-5xl items-end gap-4">
                    <Link
                        href={`/main/${child.id}?topik=${topic}`}
                        aria-label="Berhenti, kembali ke pilihan babak"
                        className={`${ROUND_BUTTON} mb-4`}
                    >
                        <Cross />
                    </Link>
                    <Track filled={filled} total={total} mood={solved || !current ? 'senang' : 'bertanya'} />
                </div>
            </header>

            <main className="mx-auto flex w-full max-w-5xl grow flex-col px-4 pt-5 pb-8 sm:px-6">
                {!hasMet && question ? (
                    <Meet words={words} onStart={() => setHasMet(true)} />
                ) : question && current ? (
                    <div key={current.id} className="flex grow flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <SpeakButton text={questionTexts(question)} />
                            <h1
                                ref={heading}
                                tabIndex={-1}
                                className="text-2xl leading-snug font-bold text-pretty outline-none sm:text-3xl sm:leading-snug"
                            >
                                {keepNumbers(question.prompt)}
                            </h1>
                        </div>

                        <div
                            className={
                                isBeside
                                    ? 'flex flex-wrap items-center justify-center gap-4 sm:gap-6'
                                    : 'flex flex-col gap-6'
                            }
                        >
                            {question.listen && (
                                <Listen
                                    text={question.listen}
                                    isHidden={question.interaction.kind === 'arrange' && !solved}
                                />
                            )}
                            <Stage
                                scene={question.scene}
                                inEnglish={inEnglish}
                                found={solved ? (question.after ?? null) : null}
                            />
                        </div>

                        {question.interaction.kind === 'choice' ? (
                            <ChoiceAnswer
                                interaction={question.interaction}
                                tried={mistakes.flatMap((given) => ('choice' in given ? [given.choice] : []))}
                                solved={solved}
                                onAnswer={(choice) => answer({ choice })}
                            />
                        ) : question.interaction.kind === 'arrange' ? (
                            <ArrangeAnswer
                                interaction={question.interaction}
                                solved={solved}
                                onAnswer={(placed) => answer({ placed })}
                            />
                        ) : (
                            <TrayAnswer
                                interaction={question.interaction}
                                inEnglish={inEnglish}
                                mistakes={mistakes.length}
                                solved={solved}
                                onAnswer={(placed) => answer({ placed })}
                            />
                        )}

                        <div aria-live="polite" className="min-h-28">
                            {solved ? (
                                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                                    <p className="font-display text-4xl font-extrabold">
                                        {PRAISE[current.id % PRAISE.length]}
                                    </p>
                                    {failed ? (
                                        <div className="flex flex-wrap items-center justify-center gap-4">
                                            <p className="max-w-72 text-lg">
                                                Internet terputus. Jawabanmu belum tersimpan.
                                            </p>
                                            <GoButton onClick={() => void flush()}>Kirim lagi</GoButton>
                                        </div>
                                    ) : (
                                        <GoButton ref={next} disabled={!isSaved} onClick={advance}>
                                            {isSaved ? 'Lanjut' : 'Menyimpan…'}
                                        </GoButton>
                                    )}
                                </div>
                            ) : (
                                mistakes.length > 0 && (
                                    <div
                                        key={mistakes.length}
                                        className="mx-auto flex max-w-3xl animate-muncul items-center gap-4 rounded-kartu bg-tinta p-4 text-white"
                                    >
                                        <SiTahu mood="berpikir" className="w-16 shrink-0 sm:w-20" />
                                        <p className="grow text-xl leading-snug sm:text-2xl">
                                            <strong className="block font-display">{NOT_YET}</strong>
                                            {keepNumbers(question.hint)}
                                        </p>
                                        <SpeakButton text={question.hint} className="rounded-full ring-3 ring-white" />
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                ) : (
                    <Finished {...props} />
                )}
            </main>
        </div>
    );
}

/** What to say when a question in English is solved, so the picture and the word meet once more. */
function rightWords({ listen, after, interaction }: Question): string | null {
    const text = after ?? listen;

    if (text) {
        return text;
    }

    const card = interaction.kind === 'choice' ? interaction.cards[interaction.correct] : undefined;

    return card?.kind === 'word' ? card.text : null;
}

/** `isHidden` keeps a sentence out of sight that the child still has to build. */
function Listen({ text, isHidden }: { text: string; isHidden: boolean }) {
    const size =
        text.length > 40 ? 'text-xl sm:text-3xl' : text.length > 18 ? 'text-2xl sm:text-4xl' : 'text-3xl sm:text-5xl';

    return (
        <div className="flex max-w-full items-center gap-4 self-center rounded-[40px] bg-white py-2 pr-7 pl-2">
            <SpeakButton text={english(text)} />
            {isHidden ? (
                <p className="font-display text-2xl leading-tight font-bold sm:text-3xl">Dengarkan lagi</p>
            ) : (
                <p lang="en" className={`font-display leading-tight font-extrabold text-pretty ${size}`}>
                    {text}
                </p>
            )}
        </div>
    );
}

/** A number stays on the line of the word it counts, so "4 donat" is read as one thing. */
function keepNumbers(text: string): string {
    return text.replace(/ (\d+[.,?])/g, '\u00a0$1').replace(/(\d+) /g, '$1\u00a0');
}

/** Si Tahu stands on the square of the current question and walks on when it is solved. */
function Track({ filled, total, mood }: { filled: number; total: number; mood: Mood }) {
    const position = Math.min(filled, total - 1);

    return (
        <div className="min-w-0 grow" role="img" aria-label={`${filled} dari ${total} soal selesai`}>
            <div className="mx-auto max-w-2xl">
                <div
                    className="flex w-1/6 justify-center transition-[translate] duration-500 ease-in-out"
                    style={{ translate: `${position * 100}% 0` }}
                >
                    <SiTahu mood={mood} className="-mb-1 w-11 sm:w-14" />
                </div>
                <div className="grid grid-cols-6">
                    {Array.from({ length: total }, (_, index) => (
                        <span
                            key={index}
                            className="flex h-9 items-center justify-center border-3 border-l-0 border-tinta bg-white first:rounded-l-xl first:border-l-3 last:rounded-r-xl sm:h-10"
                        >
                            {index < filled && (
                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-7 animate-muncul"
                                    fill="none"
                                    stroke="var(--color-jalan)"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="m5 13 5 5 9-12" />
                                </svg>
                            )}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

/** The first time a round is finished, its sticker waits for the child to open it. */
function Finished({ child, topic, level, lastLevel, isReplay }: Props) {
    const [open, setOpen] = useState(isReplay);
    const [starting, setStarting] = useState(false);
    const heading = useRef<HTMLHeadingElement>(null);
    const sticker = stickerFor(topic, level);
    const { picture, name, meaning, fact } = sticker;
    const guess = guessSticker(sticker);

    useEffect(() => {
        heading.current?.focus({ preventScroll: true });
        speak(...(open ? stickerTexts(sticker) : [guess]));
    }, [open, sticker, guess]);

    if (!open) {
        return (
            <div className="flex grow flex-col items-center justify-center gap-6 text-center">
                <h1 ref={heading} tabIndex={-1} className="huruf-besar text-4xl outline-none sm:text-7xl">
                    Kamu dapat stiker!
                </h1>
                <p className="text-2xl">{guess.slice(guess.indexOf('!') + 2)}</p>
                <StickerArt picture={picture} look="secret" className="size-56 animate-muncul sm:size-72" />
                <GoButton
                    onClick={() => {
                        sound.reveal();
                        setOpen(true);
                    }}
                >
                    Buka stiker
                </GoButton>
            </div>
        );
    }

    return (
        <div className="flex grow flex-col items-center justify-center gap-6">
            <div className="grid w-full items-center gap-6 rounded-kartu bg-white p-5 sm:grid-cols-[2fr_3fr] sm:gap-8 sm:p-8">
                <StickerArt
                    picture={picture}
                    className="mx-auto aspect-square w-full max-w-48 animate-muncul [--tepi-stiker:5px] sm:max-w-none"
                />
                <div>
                    <div className="flex items-center gap-4">
                        <SpeakButton text={stickerTexts(sticker)} />
                        <h1
                            ref={heading}
                            tabIndex={-1}
                            className="font-display text-4xl leading-none font-extrabold outline-none sm:text-6xl"
                        >
                            {name}
                        </h1>
                    </div>
                    {meaning && (
                        <p className="mt-3 font-display text-2xl leading-none font-bold sm:text-3xl">{meaning}</p>
                    )}
                    <p className="mt-4 text-xl leading-snug sm:text-2xl">{fact}</p>
                    <div className="mt-6 flex items-center gap-3">
                        <SiTahu mood="senang" className="w-16 shrink-0 sm:w-20" />
                        <p className="font-display text-2xl leading-tight font-bold">
                            Sekarang {child.name} jadi tahu!
                        </p>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
                {level < lastLevel && (
                    <GoButton
                        disabled={starting}
                        onClick={() =>
                            router.post(
                                `/main/${child.id}/${topic}/${level + 1}`,
                                {},
                                { onStart: () => setStarting(true), onFinish: () => setStarting(false) },
                            )
                        }
                    >
                        Lanjut ke babak {level + 1}
                    </GoButton>
                )}
                <Link
                    href={`/main/${child.id}?topik=${topic}`}
                    className={`${BIG_BUTTON} ${level < lastLevel ? PLAIN : GO}`}
                >
                    Pilih babak lain
                </Link>
                <Link href={`/main/${child.id}/stiker`} className={`${BIG_BUTTON} ${PLAIN}`}>
                    Album stiker
                </Link>
            </div>
        </div>
    );
}
