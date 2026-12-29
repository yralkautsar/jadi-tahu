import { Head, Link } from '@inertiajs/react';

import { SpeakButton } from '@/components/controls';
import { Scene } from '@/components/Scene';
import { SiTahu } from '@/components/SiTahu';
import { WHO_PLAYS } from '@/lib/spoken';
import type { Child } from '@/types';

export default function Children({ children }: { children: Child[] }) {
    return (
        <main className="isolate flex min-h-dvh flex-col items-center justify-center px-4 py-10">
            <Scene topic="menghitung" />
            <Head title="Siapa yang main?" />

            <SiTahu mood="bertanya" className="w-28 sm:w-36" />
            <div className="mt-5 flex items-center gap-4">
                <SpeakButton text={WHO_PLAYS} />
                <h1 className="font-display text-4xl leading-none font-extrabold sm:text-6xl">{WHO_PLAYS}</h1>
            </div>

            <ul className="mt-10 flex w-full max-w-4xl flex-wrap justify-center gap-4 sm:gap-6">
                {children.map((child) => (
                    <li key={child.id}>
                        <Link
                            href={`/main/${child.id}`}
                            className="flex min-h-28 min-w-40 items-center justify-center rounded-kartu bg-white px-6 py-4 text-center font-display text-3xl leading-tight font-bold wrap-anywhere shadow-[0_7px_0_var(--color-besi)] transition-[translate,box-shadow] duration-75 active:translate-y-1.5 active:shadow-none sm:min-w-56 sm:text-4xl"
                        >
                            {child.name}
                        </Link>
                    </li>
                ))}
            </ul>

            <Link
                href="/orangtua"
                className="mt-12 flex min-h-12 items-center rounded-full bg-white px-5 text-lg font-bold"
            >
                Orang tua
            </Link>
        </main>
    );
}
