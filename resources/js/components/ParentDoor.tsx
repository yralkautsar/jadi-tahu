import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Scene } from '@/components/Scene';
import { SiTahu } from '@/components/SiTahu';

/** The frame around the forms a parent fills in before anyone can play. */
export function ParentDoor({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
    const { name } = usePage<{ name: string }>().props;

    return (
        <main className="isolate mx-auto w-full max-w-md px-4 py-8 sm:py-12">
            <Scene topic="menghitung" />
            <div className="flex items-end justify-center gap-3">
                <p className="huruf-besar text-6xl whitespace-nowrap">{name}</p>
                <SiTahu mood="senang" className="w-16 shrink-0 sm:w-20" />
            </div>
            <div className="mt-6 rounded-kartu bg-white p-5 sm:p-7">
                <h1 className="font-display text-3xl leading-none font-extrabold text-balance">{title}</h1>
                {intro && <div className="mt-2 text-lg">{intro}</div>}
                <div className="mt-5">{children}</div>
            </div>
        </main>
    );
}
