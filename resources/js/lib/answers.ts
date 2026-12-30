import { useCallback, useRef, useState } from 'react';

import type { Progress, Question } from '@/types';

export type Answer = { choice: number } | { placed: number[] };

interface Pending {
    question_id: number;
    elapsed_ms: number;
    answer: Answer;
}

/** The page grades first so feedback is instant. The server grades again and keeps the score. */
export function isCorrect({ interaction }: Question, answer: Answer): boolean {
    if (interaction.kind === 'choice') {
        return 'choice' in answer && answer.choice === interaction.correct;
    }

    if (!('placed' in answer)) {
        return false;
    }

    if (interaction.kind === 'fill') {
        return interaction.have + answer.placed.length === interaction.target;
    }

    // Two equal words may trade places, so the sentence decides.
    if (interaction.kind === 'arrange') {
        return answer.placed.map((index) => interaction.words[index]).join(' ') === interaction.sentence;
    }

    const choices = interaction.kind === 'sort' ? interaction.tokens : interaction.pictures;

    return choices.every(({ belongs }, index) => belongs === answer.placed.includes(index));
}

function csrfToken(): string {
    const cookie = document.cookie.split('; ').find((part) => part.startsWith('XSRF-TOKEN='));

    return decodeURIComponent(cookie?.slice('XSRF-TOKEN='.length) ?? '');
}

async function post(sessionId: number, { question_id, elapsed_ms, answer }: Pending): Promise<Progress> {
    const response = await fetch(`/kuis/${sessionId}/jawaban`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-XSRF-TOKEN': csrfToken() },
        body: JSON.stringify({ question_id, elapsed_ms, ...answer }),
        signal: AbortSignal.timeout(15_000),
    });

    if (response.status === 401 || response.status === 419) {
        window.location.reload();
    }

    if (!response.ok) {
        throw new Error(`Jawaban ditolak: ${response.status}`);
    }

    return (await response.json()) as Progress;
}

/** Sends answers one at a time, in order. After a lost connection the unsent ones wait for `flush`. */
export function useAnswerQueue(sessionId: number, onSaved: (progress: Progress) => void) {
    const queue = useRef<Pending[]>([]);
    const sending = useRef(false);
    const [failed, setFailed] = useState(false);

    const flush = useCallback(async () => {
        if (sending.current) {
            return;
        }

        sending.current = true;
        setFailed(false);

        try {
            while (queue.current[0]) {
                const progress = await post(sessionId, queue.current[0]);
                queue.current.shift();
                onSaved(progress);
            }
        } catch {
            setFailed(true);
        } finally {
            sending.current = false;
        }
    }, [sessionId, onSaved]);

    const send = useCallback(
        (pending: Pending) => {
            queue.current.push(pending);
            void flush();
        },
        [flush],
    );

    return { send, flush, failed };
}
