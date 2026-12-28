import { useSyncExternalStore } from 'react';

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

function indonesianVoice(): SpeechSynthesisVoice | undefined {
    // Older Android versions still report Indonesian as "in".
    return synth?.getVoices().find((voice) => /^(id|in)([-_]|$)/i.test(voice.lang));
}

/** Reads text aloud in Indonesian. Stays silent when the device has no Indonesian voice. */
export function speak(text: string): void {
    const voice = indonesianVoice();

    if (!synth || !voice) {
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = 'id-ID';
    utterance.rate = 0.9;

    synth.cancel();
    synth.speak(utterance);
}

export function stopSpeaking(): void {
    synth?.cancel();
}

function subscribe(onChange: () => void): () => void {
    synth?.addEventListener('voiceschanged', onChange);

    return () => synth?.removeEventListener('voiceschanged', onChange);
}

export function useCanSpeak(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => indonesianVoice() !== undefined,
        () => false,
    );
}
