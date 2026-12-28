import type { ComponentProps, InputHTMLAttributes } from 'react';
import { useId, useState } from 'react';

import { speak, useCanSpeak } from '@/lib/speech';

/** Shared by every big button and link a child presses. The lower edge sinks to answer the finger. */
export const BIG_BUTTON =
    'inline-flex min-h-16 items-center justify-center rounded-tombol px-8 font-display text-2xl font-bold transition-[translate,box-shadow] duration-75 active:translate-y-1.5 active:shadow-none disabled:translate-y-1.5 disabled:bg-white/55 disabled:text-tinta disabled:shadow-none';
export const GO = 'bg-jalan text-white shadow-[0_6px_0_var(--color-jalan-tua)]';
export const PLAIN = 'bg-white text-tinta shadow-[0_6px_0_var(--color-besi)]';

export function GoButton({ className = '', ...props }: ComponentProps<'button'>) {
    return <button type="button" {...props} className={`${BIG_BUTTON} ${GO} ${className}`} />;
}

export const ROUND_BUTTON = 'flex size-14 shrink-0 items-center justify-center rounded-full bg-white active:scale-90';

export function Cross() {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
        >
            <path d="m6 6 12 12M18 6 6 18" />
        </svg>
    );
}

export function CloseButton({ className = '', ...props }: ComponentProps<'button'>) {
    return (
        <button type="button" {...props} className={`${ROUND_BUTTON} ${className}`}>
            <Cross />
        </button>
    );
}

export function SpeakButton({ text, className = '' }: { text: string; className?: string }) {
    const canSpeak = useCanSpeak();
    const [explained, setExplained] = useState(false);

    return (
        <span className={`relative shrink-0 ${className}`}>
            <button
                type="button"
                aria-label="Dengarkan"
                onClick={() => (canSpeak ? speak(text) : setExplained(!explained))}
                className="flex size-16 items-center justify-center rounded-full bg-tinta text-white transition-transform active:scale-90"
            >
                <svg
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    className="size-9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M5 12h5l7-6v20l-7-6H5Z" fill="currentColor" />
                    {canSpeak ? <path d="M21 11c2 3 2 7 0 10m4-14c4 5 4 13 0 18" /> : <path d="m22 12 7 8m0-8-7 8" />}
                </svg>
            </button>
            {explained && !canSpeak && (
                <span
                    role="status"
                    className="absolute top-full left-0 z-10 mt-2 w-56 rounded-xl bg-tinta p-3 text-base leading-snug text-white"
                >
                    Suara belum ada di alat ini. Minta orang tua membacakan.
                </span>
            )}
        </span>
    );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    help?: string;
    error?: string;
}

export function Field({ label, help, error, className = '', ...props }: FieldProps) {
    const id = useId();
    const describedBy = [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;

    return (
        <div className={className}>
            <label htmlFor={id} className="block font-bold">
                {label}
            </label>
            {help && (
                <p id={`${id}-help`} className="text-base text-besi">
                    {help}
                </p>
            )}
            <input
                {...props}
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className="mt-1.5 h-13 w-full rounded-xl border-2 border-besi bg-white px-4 text-lg aria-invalid:border-henti"
            />
            {error && (
                <p id={`${id}-error`} className="mt-1 font-bold text-henti">
                    {error}
                </p>
            )}
        </div>
    );
}
