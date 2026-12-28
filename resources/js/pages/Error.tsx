import { Head, Link } from '@inertiajs/react';

import { BIG_BUTTON, GO } from '@/components/controls';
import { Scene } from '@/components/Scene';
import { SiTahu } from '@/components/SiTahu';

const MESSAGES: Record<number, string> = {
    403: 'Halaman ini belum bisa dibuka dari akun ini.',
    404: 'Halaman ini tidak ada.',
    419: 'Halaman sudah terlalu lama terbuka. Muat ulang, lalu coba lagi.',
    429: 'Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.',
    503: 'Aplikasi sedang diperbarui. Coba lagi beberapa menit lagi.',
};

export default function ErrorPage({ error }: { error: { status: number } }) {
    return (
        <main className="isolate flex min-h-dvh flex-col items-center justify-center px-4 py-10 text-center">
            <Scene topic="menghitung" />
            <Head title="Berhenti dulu" />
            <SiTahu mood="berpikir" className="w-36" />
            <h1 className="mt-6 font-display text-5xl leading-none font-extrabold">Berhenti dulu</h1>
            <p className="mt-4 max-w-xl text-xl">
                {MESSAGES[error.status] ?? 'Ada yang rusak di aplikasi. Coba lagi sebentar lagi.'}
            </p>
            <Link href="/" className={`${BIG_BUTTON} ${GO} mt-8`}>
                Ke halaman awal
            </Link>
        </main>
    );
}
