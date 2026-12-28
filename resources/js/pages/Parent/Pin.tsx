import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';

import { Field, GoButton } from '@/components/controls';
import { ParentDoor } from '@/components/ParentDoor';

const PIN_INPUT = {
    type: 'password',
    inputMode: 'numeric',
    pattern: '[0-9]{4}',
    title: '4 angka',
    maxLength: 4,
    autoComplete: 'off',
    required: true,
} as const;

export default function Pin() {
    const [forgotten, setForgotten] = useState(false);

    return (
        <ParentDoor title={forgotten ? 'Buat PIN baru' : 'Khusus orang tua'}>
            <Head title="Khusus orang tua" />
            {forgotten ? (
                <Form key="replace" action="/orangtua/pin" method="put" className="space-y-5">
                    {({ errors, processing }) => (
                        <>
                            <Field
                                label="Kata sandi akun"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                autoFocus
                                error={errors.password}
                            />
                            <Field
                                label="PIN baru"
                                help="4 angka."
                                name="new_pin"
                                {...PIN_INPUT}
                                error={errors.new_pin}
                            />
                            <GoButton type="submit" disabled={processing} className="w-full">
                                Simpan PIN
                            </GoButton>
                        </>
                    )}
                </Form>
            ) : (
                <Form key="enter" action="/orangtua/pin" method="post" resetOnError className="space-y-5">
                    {({ errors, processing }) => (
                        <>
                            <Field label="PIN 4 angka" name="pin" {...PIN_INPUT} autoFocus error={errors.pin} />
                            <GoButton type="submit" disabled={processing} className="w-full">
                                Buka laporan
                            </GoButton>
                        </>
                    )}
                </Form>
            )}
            <div className="mt-6 flex flex-wrap justify-between gap-x-6">
                <button
                    type="button"
                    onClick={() => setForgotten(!forgotten)}
                    className="min-h-11 font-bold underline underline-offset-4"
                >
                    {forgotten ? 'Pakai PIN lama' : 'Lupa PIN'}
                </button>
                <Link href="/main" className="flex min-h-11 items-center font-bold underline underline-offset-4">
                    Kembali main
                </Link>
            </div>
        </ParentDoor>
    );
}
