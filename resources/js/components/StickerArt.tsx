import { ANIMALS } from '@/components/animals';
import { FOODS } from '@/components/foods';
import type { StickerPicture } from '@/lib/stickers';

/** `secret` hides everything but the outline, so a child can guess what it is. `locked` is the same, paler. */
export type StickerLook = 'open' | 'secret' | 'locked';

const FILTERS: Record<StickerLook, string> = {
    open: '',
    secret: 'brightness-0 invert-20',
    locked: 'brightness-0 invert-70',
};

const PICTURES = { ...ANIMALS, ...FOODS };

export function StickerArt({
    picture,
    look = 'open',
    className = '',
}: {
    picture: StickerPicture;
    look?: StickerLook;
    className?: string;
}) {
    return (
        <span className={`stiker block ${className}`}>
            <svg viewBox="-4 -4 128 128" aria-hidden="true" className={`size-full ${FILTERS[look]}`}>
                {PICTURES[picture]}
            </svg>
        </span>
    );
}
