import { AnimalArt } from '@/components/animals';
import type { AnimalName } from '@/lib/stickers';

/** `secret` hides everything but the outline, so a child can guess the animal. `locked` is the same, paler. */
export type StickerLook = 'open' | 'secret' | 'locked';

const FILTERS: Record<StickerLook, string> = {
    open: '',
    secret: 'brightness-0 invert-20',
    locked: 'brightness-0 invert-70',
};

export function StickerArt({
    animal,
    look = 'open',
    className = '',
}: {
    animal: AnimalName;
    look?: StickerLook;
    className?: string;
}) {
    return (
        <span className={`stiker block ${className}`}>
            <AnimalArt animal={animal} className={`size-full ${FILTERS[look]}`} />
        </span>
    );
}
