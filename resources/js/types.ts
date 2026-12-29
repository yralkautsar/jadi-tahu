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

export type TopicSlug =
    | 'menghitung'
    | 'membandingkan'
    | 'menambah'
    | 'mengurangi'
    | 'bentuk-pola'
    | 'animals'
    | 'colors'
    | 'numbers'
    | 'describing-animals';

export type ThingName =
    | 'cat'
    | 'dog'
    | 'fish'
    | 'duck'
    | 'rabbit'
    | 'cow'
    | 'bird'
    | 'elephant'
    | 'giraffe'
    | 'zebra'
    | 'penguin'
    | 'turtle'
    | 'butterfly'
    | 'owl'
    | 'bat'
    | 'whale'
    | 'octopus'
    | 'capybara'
    | 'paint'
    | 'balloon'
    | 'ball'
    | 'car'
    | 'hat';

export type PaintName =
    | 'red'
    | 'blue'
    | 'yellow'
    | 'green'
    | 'orange'
    | 'purple'
    | 'pink'
    | 'brown'
    | 'black'
    | 'white';

export interface Picture {
    thing: ThingName;
    paint: PaintName | null;
    small: boolean;
}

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
    | { kind: 'object'; name: ObjectName }
    | { kind: 'picture'; picture: Picture };

export type Card =
    | { kind: 'number'; value: number }
    | { kind: 'items'; item: ItemName; count: number; label: string; large: boolean }
    | { kind: 'pair'; item: ItemName; left: number; right: number }
    | { kind: 'shape'; shape: ShapeName; color: number; label: string | null }
    | { kind: 'picture'; picture: Picture; word: string }
    | { kind: 'word'; text: string };

/** One word or sentence the child meets before an English round. */
export interface Word {
    english: string;
    meaning: string;
    face: Card;
}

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

export interface Gather {
    kind: 'gather';
    pictures: { picture: Picture; word: string; belongs: boolean }[];
    into: string;
}

export interface Question {
    template: string;
    prompt: string;
    hint: string;
    /** English text read aloud after the prompt. Questions saved before Bahasa Inggris have no such field. */
    listen?: string | null;
    scene: Scene;
    interaction: Choice | Fill | Sort | Gather;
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
