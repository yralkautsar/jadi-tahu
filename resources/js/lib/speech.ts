/** One recording per text the app can say. A new voice gets a new folder, so no device keeps the old one. */
const VOICE = '/suara/f1';
const PAUSE_MS = 250;

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
const clips = new Map<string, Promise<string>>();
let player: HTMLAudioElement | null = null;
let turn = 0;

/** FNV-1a. tools/suara/rekam.py and tests/speech.rs name the recordings the same way. */
function clipName(text: string): string {
    let hash = 0x811c9dc5;

    for (const byte of new TextEncoder().encode(text)) {
        hash = Math.imul(hash ^ byte, 0x01000193) >>> 0;
    }

    return hash.toString(16).padStart(8, '0');
}

function load(text: string): Promise<string> {
    const known = clips.get(text);

    if (known) {
        return known;
    }

    const clip = fetch(`${VOICE}/${clipName(text)}.mp3`).then(async (response) => {
        if (!response.ok) {
            throw new Error(`Rekaman tidak ada: ${text}`);
        }

        return URL.createObjectURL(await response.blob());
    });

    clips.set(text, clip);
    clip.catch(() => clips.delete(text));

    return clip;
}

function play(audio: HTMLAudioElement, url: string): Promise<void> {
    return new Promise((resolve, reject) => {
        audio.onended = () => resolve();
        audio.onerror = () => reject(new Error('Rekaman tidak bisa diputar'));
        audio.src = url;
        audio.play().catch(reject);
    });
}

/**
 * Plays the recordings of these texts one after another. Without them, for example offline, the voice of the
 * device takes over.
 */
export function speak(...texts: string[]): void {
    stopSpeaking();
    void read(texts, turn);
}

async function read(texts: string[], mine: number): Promise<void> {
    // iPad only lets an element play later if a finger has started that same element before.
    player ??= new Audio();

    try {
        for (const [index, url] of (await Promise.all(texts.map(load))).entries()) {
            if (index > 0) {
                await new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
            }

            if (mine !== turn) {
                return;
            }

            await play(player, url);
        }
    } catch (error) {
        // The browser refuses sound until the first touch. The speaker button is there for that.
        if (mine === turn && !(error instanceof DOMException && error.name === 'NotAllowedError')) {
            speakWithDevice(texts.join(' '));
        }
    }
}

function speakWithDevice(text: string): void {
    // Older Android versions still report Indonesian as "in".
    const voice = synth?.getVoices().find(({ lang }) => /^(id|in)([-_]|$)/i.test(lang));

    if (!synth || !voice) {
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = 'id-ID';
    utterance.rate = 0.9;
    synth.speak(utterance);
}

export function stopSpeaking(): void {
    turn += 1;
    player?.pause();
    synth?.cancel();
}
