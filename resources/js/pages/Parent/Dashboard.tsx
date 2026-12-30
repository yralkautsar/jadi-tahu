import { Form, Head, Link, router, usePoll } from '@inertiajs/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { PLACES, SUBJECTS, type SubjectSlug } from '@/lib/places';
import { GREETING } from '@/lib/spoken';
import { speak } from '@/lib/speech';
import type { TopicSlug } from '@/types';

interface Topic {
    topic: TopicSlug;
    title: string;
    finished_rounds: number;
    answered: number;
    first_try: number;
    in_progress: boolean;
    /** No longer played. Only its results are left. */
    retired: boolean;
}

interface Round {
    id: number;
    title: string;
    level: number;
    finished_at: string;
    first_try: number;
    elapsed_ms: number;
}

interface Child {
    id: number;
    name: string;
    topics: Topic[];
    recent: Round[];
}

interface Props {
    children: Child[];
    email: string;
    questionsPerRound: number;
}

/** Below this many answers a low score says more about luck than about the topic. */
const ENOUGH_ANSWERS = 6;

const BUTTON = 'inline-flex min-h-11 items-center justify-center rounded-lg px-4 font-medium';
const SECONDARY = `${BUTTON} bg-neutral-100 hover:bg-neutral-200`;
const PRIMARY = `${BUTTON} bg-neutral-900 text-white hover:bg-black disabled:opacity-60`;
const INPUT = 'h-11 w-full rounded-lg border border-neutral-500 bg-white px-3 aria-invalid:border-henti';

const DATE = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function Dashboard({ children, email, questionsPerRound }: Props) {
    usePoll(15_000, { only: ['children'] });

    return (
        <div className="min-h-dvh bg-white font-report text-base text-neutral-900">
            <Head title="Laporan belajar" />

            <header className="border-b border-neutral-200">
                <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-4">
                    <h1 className="text-2xl font-semibold tracking-tight">Laporan belajar</h1>
                    {children.length > 0 && (
                        <Link href="/main" className={PRIMARY}>
                            Kembali main
                        </Link>
                    )}
                </div>
            </header>

            <main className="mx-auto max-w-4xl space-y-16 px-4 py-8">
                {children.length === 0 && <p>Belum ada anak di akun ini. Tambahkan nama panggilannya di bawah.</p>}
                {children.map((child) => (
                    <Report key={child.id} child={child} questionsPerRound={questionsPerRound} />
                ))}
                <Settings email={email} />
            </main>
        </div>
    );
}

function Report({ child, questionsPerRound }: { child: Child; questionsPerRound: number }) {
    const current = child.topics.filter(({ retired }) => !retired);
    const started = child.topics.some((topic) => topic.answered > 0);

    return (
        <section aria-labelledby={`child-${child.id}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 id={`child-${child.id}`} className="text-3xl font-semibold tracking-tight wrap-anywhere">
                    {child.name}
                </h2>
                <ChildActions child={child} />
            </div>

            {started ? (
                <>
                    <p className="mt-2 max-w-prose text-lg text-pretty">{finding(child)}</p>

                    <p className="mt-8 text-sm text-neutral-600">
                        Benar langsung berarti dijawab benar tanpa petunjuk, pada percobaan pertama.
                    </p>
                    {(Object.keys(SUBJECTS) as SubjectSlug[]).map((subject) => (
                        <Subject
                            key={subject}
                            title={SUBJECTS[subject].title}
                            topics={current.filter(({ topic }) => PLACES[topic].subject === subject)}
                        />
                    ))}
                    {current.length < child.topics.length && (
                        <Subject title="Topik lama" topics={child.topics.filter(({ retired }) => retired)} />
                    )}

                    {child.recent.length > 0 && (
                        <>
                            <h3 className="mt-8 text-lg font-semibold">Babak terakhir</h3>
                            <ul className="mt-2 tabular-nums">
                                {child.recent.map((round) => (
                                    <li
                                        key={round.id}
                                        className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-neutral-200 py-3"
                                    >
                                        <span>
                                            <span className="font-medium">
                                                {round.title}, babak {round.level}
                                            </span>{' '}
                                            <time dateTime={round.finished_at} className="text-sm text-neutral-600">
                                                {DATE.format(new Date(round.finished_at))}
                                            </time>
                                        </span>
                                        <span>
                                            {round.first_try} dari {questionsPerRound} benar langsung,{' '}
                                            {duration(round.elapsed_ms)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </>
            ) : (
                <p className="mt-2 text-lg">Belum ada soal yang dijawab. Laporan muncul setelah soal pertama.</p>
            )}
        </section>
    );
}

function Subject({ title, topics }: { title: string; topics: Topic[] }) {
    return (
        <>
            <h3 className="mt-6 text-lg font-semibold">{title}</h3>
            <table className="mt-3 w-full table-fixed text-left tabular-nums">
                <thead className="text-sm text-neutral-600">
                    <tr className="border-b border-neutral-300">
                        <th className="w-2/5 py-2 pr-3 font-medium">Topik</th>
                        <th className="py-2 pr-3 text-right font-medium">Benar langsung</th>
                        <th className="py-2 text-right font-medium">Babak selesai</th>
                    </tr>
                </thead>
                <tbody>
                    {topics.map((topic) => (
                        <tr key={topic.topic} className="border-b border-neutral-200">
                            <th scope="row" className="py-3 pr-3 font-medium">
                                {topic.title}
                                {PLACES[topic.topic].meaning && (
                                    <span className="font-normal text-neutral-600">
                                        {' '}
                                        ({PLACES[topic.topic].meaning?.toLowerCase()})
                                    </span>
                                )}
                                {topic.in_progress && (
                                    <span className="block text-sm font-normal text-neutral-600">
                                        Sedang berlangsung
                                    </span>
                                )}
                            </th>
                            <td className="py-3 pr-3 text-right">
                                {topic.answered > 0 ? (
                                    `${topic.first_try} dari ${topic.answered} soal`
                                ) : (
                                    <span className="text-neutral-600">Belum dimulai</span>
                                )}
                            </td>
                            <td className="py-3 text-right">{topic.finished_rounds} dari 3</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

function finding({ name, topics }: Child): string {
    const share = (topic: Topic) => topic.first_try / topic.answered;
    const tested = topics
        .filter((topic) => !topic.retired && topic.answered >= ENOUGH_ANSWERS)
        .sort((a, b) => share(a) - share(b));
    const weakest = tested[0];

    if (!weakest) {
        return `${name} baru mulai. Selesaikan satu babak supaya laporan ini bisa menunjukkan topik yang perlu dibantu.`;
    }

    if (share(weakest) === 1) {
        return `${name} menjawab benar langsung di semua topik yang sudah dicoba.`;
    }

    const score = `${weakest.first_try} dari ${weakest.answered} soal benar langsung`;

    return share(weakest) < 0.7
        ? `${name} paling perlu ditemani di topik ${weakest.title}: ${score}.`
        : `${name} lancar di semua topik yang sudah dicoba. Yang terendah ${weakest.title}: ${score}.`;
}

function duration(milliseconds: number): string {
    const seconds = Math.round(milliseconds / 1000);

    return seconds < 60 ? `${seconds} detik` : `${Math.floor(seconds / 60)} menit ${seconds % 60} detik`;
}

function ChildActions({ child }: { child: Child }) {
    const [open, setOpen] = useState<'rename' | 'delete' | null>(null);

    return (
        <div className="flex gap-2">
            <button type="button" className={SECONDARY} onClick={() => setOpen('rename')}>
                Ganti nama
            </button>
            <button type="button" className={SECONDARY} onClick={() => setOpen('delete')}>
                Hapus
            </button>

            {open === 'rename' && (
                <Dialog title={`Ganti nama ${child.name}`} onClose={() => setOpen(null)}>
                    <Form action={`/orangtua/anak/${child.id}`} method="patch" onSuccess={() => setOpen(null)}>
                        {({ errors, processing }) => (
                            <>
                                <NameInput error={errors.name} defaultValue={child.name} />
                                <div className="mt-5 flex justify-end gap-2">
                                    <button type="button" className={SECONDARY} onClick={() => setOpen(null)}>
                                        Batal
                                    </button>
                                    <button type="submit" className={PRIMARY} disabled={processing}>
                                        Simpan nama
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>
                </Dialog>
            )}

            {open === 'delete' && (
                <Dialog title={`Hapus ${child.name}?`} onClose={() => setOpen(null)}>
                    <p>Semua hasil belajar {child.name} ikut terhapus dan tidak bisa dikembalikan.</p>
                    <div className="mt-5 flex justify-end gap-2">
                        <button type="button" className={SECONDARY} onClick={() => setOpen(null)}>
                            Batal
                        </button>
                        <button
                            type="button"
                            className={`${BUTTON} bg-henti text-white hover:brightness-90`}
                            onClick={() => router.delete(`/orangtua/anak/${child.id}`)}
                        >
                            Hapus {child.name}
                        </button>
                    </div>
                </Dialog>
            )}
        </div>
    );
}

function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => dialog.current?.showModal(), []);

    return (
        <dialog
            ref={dialog}
            aria-label={title}
            onClose={onClose}
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 text-neutral-900 backdrop:bg-black/50"
        >
            <h2 className="mb-4 text-xl font-semibold">{title}</h2>
            {children}
        </dialog>
    );
}

function NameInput({ error, defaultValue }: { error?: string; defaultValue?: string }) {
    return (
        <label className="block">
            <span className="font-medium">Nama panggilan</span>
            <input
                name="name"
                defaultValue={defaultValue}
                maxLength={30}
                required
                autoComplete="off"
                aria-invalid={error ? true : undefined}
                className={`${INPUT} mt-1.5`}
            />
            {error && <span className="mt-1 block text-sm text-henti">{error}</span>}
        </label>
    );
}

function Settings({ email }: { email: string }) {
    return (
        <section aria-labelledby="settings" className="border-t border-neutral-200 pt-8">
            <h2 id="settings" className="text-lg font-semibold">
                Pengaturan
            </h2>

            <Form action="/orangtua/anak" method="post" resetOnSuccess className="mt-4 flex max-w-md items-start gap-2">
                {({ errors, processing }) => (
                    <>
                        <div className="grow">
                            <NameInput error={errors.name} />
                        </div>
                        <button type="submit" className={`${PRIMARY} mt-7.5 shrink-0`} disabled={processing}>
                            Tambah anak
                        </button>
                    </>
                )}
            </Form>

            <div className="mt-8 max-w-prose">
                <h3 className="font-medium">Suara soal</h3>
                <p className="mt-1">Kalau tidak terdengar, cek volume media dan mode senyap di alat ini.</p>
                <button type="button" className={`${SECONDARY} mt-2`} onClick={() => speak(GREETING)}>
                    Coba suara
                </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="wrap-anywhere">Masuk sebagai {email}</p>
                <button type="button" className={SECONDARY} onClick={() => router.post('/keluar')}>
                    Keluar
                </button>
            </div>
        </section>
    );
}
