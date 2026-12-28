let context: AudioContext | null = null;

function play(notes: { pitch: number; at: number; length: number }[], type: OscillatorType, volume: number): void {
    try {
        context ??= new AudioContext();
        void context.resume();

        for (const { pitch, at, length } of notes) {
            const start = context.currentTime + at;
            const oscillator = context.createOscillator();
            const gain = context.createGain();

            oscillator.type = type;
            oscillator.frequency.value = pitch;
            gain.gain.setValueAtTime(volume, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + length);
            oscillator.connect(gain).connect(context.destination);
            oscillator.start(start);
            oscillator.stop(start + length);
        }
    } catch {
        // Sound is an extra. A browser without Web Audio still gets the picture and the words.
    }
}

export const sound = {
    tap: () => play([{ pitch: 520, at: 0, length: 0.07 }], 'sine', 0.12),
    right: () =>
        play(
            [
                { pitch: 523, at: 0, length: 0.16 },
                { pitch: 659, at: 0.11, length: 0.16 },
                { pitch: 784, at: 0.22, length: 0.32 },
            ],
            'triangle',
            0.2,
        ),
    wrong: () =>
        play(
            [
                { pitch: 294, at: 0, length: 0.16 },
                { pitch: 247, at: 0.14, length: 0.24 },
            ],
            'sine',
            0.16,
        ),
    reveal: () =>
        play(
            [
                { pitch: 392, at: 0, length: 0.14 },
                { pitch: 523, at: 0.1, length: 0.14 },
                { pitch: 659, at: 0.2, length: 0.14 },
                { pitch: 784, at: 0.3, length: 0.2 },
                { pitch: 1047, at: 0.42, length: 0.7 },
            ],
            'triangle',
            0.18,
        ),
};
