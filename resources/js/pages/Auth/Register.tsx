import { Form, Head, Link } from '@inertiajs/react';
import { useId } from 'react';

import { Field, GoButton } from '@/components/controls';
import { ParentDoor } from '@/components/ParentDoor';

export default function Register({ open }: { open: boolean }) {
    const consentId = useId();

    if (!open) {
        return (
            <ParentDoor title="Pendaftaran ditutup">
                <Head title="Pendaftaran ditutup" />
                <p>Aplikasi ini sudah punya akun keluarga.</p>
                <Link href="/masuk" className="mt-3 inline-block py-2 font-bold underline underline-offset-4">
                    Masuk ke akun itu
                </Link>
            </ParentDoor>
        );
    }

    return (
        <ParentDoor title="Buat akun orang tua" intro="Orang tua yang mendaftar. Anak tinggal main.">
            <Head title="Daftar" />
            <Form action="/daftar" method="post" className="space-y-5">
                {({ errors, processing }) => (
                    <>
                        <Field
                            label="Email"
                            name="email"
                            type="email"
                            autoComplete="username"
                            required
                            error={errors.email}
                        />
                        <Field
                            label="Kata sandi"
                            help="Minimal 8 karakter."
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            error={errors.password}
                        />
                        <Field
                            label="Nama panggilan anak"
                            name="child_name"
                            autoComplete="off"
                            maxLength={30}
                            required
                            error={errors.child_name}
                        />
                        <Field
                            label="PIN orang tua"
                            help="4 angka, untuk membuka halaman laporan."
                            name="pin"
                            type="password"
                            inputMode="numeric"
                            pattern="[0-9]{4}"
                            title="4 angka"
                            maxLength={4}
                            autoComplete="off"
                            required
                            error={errors.pin}
                        />
                        <div>
                            <label htmlFor={consentId} className="flex gap-3 text-base leading-snug">
                                <input
                                    id={consentId}
                                    type="checkbox"
                                    name="consent"
                                    value="1"
                                    required
                                    aria-describedby={errors.consent ? `${consentId}-error` : undefined}
                                    className="size-7 shrink-0 accent-jalan"
                                />
                                Saya orang tua atau wali. Saya setuju nama panggilan dan hasil belajar anak disimpan di
                                aplikasi ini.
                            </label>
                            {errors.consent && (
                                <p id={`${consentId}-error`} className="mt-1 font-bold text-henti">
                                    {errors.consent}
                                </p>
                            )}
                        </div>
                        <GoButton type="submit" disabled={processing} className="w-full">
                            {processing ? 'Membuat akun…' : 'Buat akun'}
                        </GoButton>
                    </>
                )}
            </Form>
            <p className="mt-6">
                Sudah punya akun?{' '}
                <Link href="/masuk" className="inline-block py-2 font-bold underline underline-offset-4">
                    Masuk
                </Link>
            </p>
        </ParentDoor>
    );
}
