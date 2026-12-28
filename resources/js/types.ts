export type ItemName =
    | 'apel'
    | 'jeruk'
    | 'telur'
    | 'donat'
    | 'ikan'
    | 'bebek'
    | 'kucing'
    | 'kapibara'
    | 'balon'
    | 'bola'
    | 'bola_biru'
    | 'wortel'
    | 'kelereng';

export type ShapeName = 'lingkaran' | 'segitiga' | 'persegi' | 'persegi_panjang' | 'segi_lima';

export type ObjectName = 'jam' | 'roda' | 'pizza' | 'tenda' | 'ubin';

export type TopicSlug = 'menghitung' | 'membandingkan' | 'menambah' | 'mengurangi' | 'bentuk-pola';

export interface Group {
    item: ItemName;
    count: number;
    label: string | null;
    leaving: number;
    boxed: boolean;
}

export type Cell =
    | { kind: 'shape'; shape: ShapeName; color: number }
    | { kind: 'number'; value: number }
    | { kind: 'blank' };

export type Scene =
    | { kind: 'none' }
    | { kind: 'groups'; groups: Group[] }
    | { kind: 'rows'; groups: Group[] }
    | { kind: 'sequence'; cells: Cell[] }
    | { kind: 'shape'; shape: ShapeName }
    | { kind: 'object'; name: ObjectName };

export type Card =
    | { kind: 'number'; value: number }
    | { kind: 'items'; item: ItemName; count: number; label: string; large: boolean }
    | { kind: 'pair'; item: ItemName; left: number; right: number }
    | { kind: 'shape'; shape: ShapeName; color: number; label: string | null };

export interface Token {
    shape: ShapeName;
    color: number;
    size: number;
    turn: number;
    belongs: boolean;
}

export interface Choice {
    kind: 'choice';
    cards: Card[];
    correct: number;
}

export interface Fill {
    kind: 'fill';
    item: ItemName;
    have: number;
    supply: number;
    target: number;
    from: string;
    into: string;
}

export interface Sort {
    kind: 'sort';
    tokens: Token[];
    into: string;
}

export interface Question {
    template: string;
    prompt: string;
    hint: string;
    scene: Scene;
    interaction: Choice | Fill | Sort;
}

export interface CurrentQuestion {
    id: number;
    content: Question;
}

export interface Progress {
    answered: number;
    first_try: number;
    question: CurrentQuestion | null;
}

/** `topics.rounds` holds one status for each of the three rounds, in order. */
export type RoundStatus = 'locked' | 'open' | 'in_progress' | 'done';

export interface Child {
    id: number;
    name: string;
}
