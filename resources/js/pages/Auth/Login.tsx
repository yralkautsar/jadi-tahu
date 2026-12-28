import { Form, Head, Link } from '@inertiajs/react';

import { Field, GoButton } from '@/components/controls';
import { ParentDoor } from '@/components/ParentDoor';

export default function Login({ canRegister }: { canRegister: boolean }) {
    return (
        <ParentDoor title="Masuk">
            <Head title="Masuk" />
            <Form action="/masuk" method="post" className="space-y-5">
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
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            error={errors.password}
                        />
                        <GoButton type="submit" disabled={processing} className="w-full">
                            {processing ? 'Memeriksa…' : 'Masuk'}
                        </GoButton>
                    </>
                )}
            </Form>
            {canRegister && (
                <p className="mt-6">
                    Belum punya akun?{' '}
                    <Link href="/daftar" className="inline-block py-2 font-bold underline underline-offset-4">
                        Daftar
                    </Link>
                </p>
            )}
        </ParentDoor>
    );
}
