use fastrand::Rng;

use super::{Draft, Word, arrange, choose, draw, hear, number_cards, say, word_card};
use crate::quiz::question::{Card, Cell, Interaction, Scene, Shape, Token};

/// The places of these words follow the colors of `ShapeArt`.
const COLORS: [(&str, &str); 4] = [
    ("red", "merah"),
    ("blue", "biru"),
    ("yellow", "kuning"),
    ("green", "hijau"),
];

const SHAPES: [Shape; 7] = [
    Shape::Lingkaran,
    Shape::Segitiga,
    Shape::Persegi,
    Shape::Bintang,
    Shape::PersegiPanjang,
    Shape::Oval,
    Shape::SegiLima,
];
/// Shapes no child mixes up, for questions about color and size.
const CLEAR: usize = 4;

const OBJECTS: [(&str, Shape); 7] = [
    ("jam", Shape::Lingkaran),
    ("roda", Shape::Lingkaran),
    ("pizza", Shape::Segitiga),
    ("tenda", Shape::Segitiga),
    ("ubin", Shape::Persegi),
    ("pintu", Shape::PersegiPanjang),
    ("cermin", Shape::Oval),
];

/// The answer, three shapes it cannot be mistaken for, and the meaning.
const DESCRIPTIONS: [(Shape, [Shape; 3], &str, &str); 6] = [
    (
        Shape::Segitiga,
        [Shape::Persegi, Shape::Lingkaran, Shape::SegiLima],
        "It has three sides.",
        "punya 3 sisi",
    ),
    (
        Shape::SegiLima,
        [Shape::Persegi, Shape::Segitiga, Shape::Lingkaran],
        "It has five sides.",
        "punya 5 sisi",
    ),
    (
        Shape::Lingkaran,
        [Shape::Persegi, Shape::Segitiga, Shape::Bintang],
        "It is round. It has no corners.",
        "bulat dan tidak punya sudut",
    ),
    (
        Shape::Persegi,
        [Shape::PersegiPanjang, Shape::Segitiga, Shape::SegiLima],
        "It has four sides. All the sides are the same.",
        "punya 4 sisi yang sama panjang",
    ),
    (
        Shape::PersegiPanjang,
        [Shape::Persegi, Shape::Segitiga, Shape::SegiLima],
        "It has four sides. Two are long, and two are short.",
        "punya 4 sisi, 2 panjang dan 2 pendek",
    ),
    (
        Shape::Bintang,
        [Shape::Lingkaran, Shape::Persegi, Shape::Segitiga],
        "It has five points. We see it in the sky.",
        "punya 5 ujung dan ada di langit",
    ),
];

const SENTENCES: [(Shape, usize, &str, &str); 6] = [
    (Shape::Lingkaran, 0, "The circle is red.", "lingkaran itu merah"),
    (Shape::Bintang, 2, "The star is yellow.", "bintang itu kuning"),
    (
        Shape::Segitiga,
        3,
        "I see a green triangle.",
        "aku melihat segitiga hijau",
    ),
    (Shape::Persegi, 1, "It is a blue square.", "itu persegi biru"),
    (
        Shape::Segitiga,
        0,
        "A triangle has three sides.",
        "segitiga punya 3 sisi",
    ),
    (
        Shape::Lingkaran,
        3,
        "A circle has no corners.",
        "lingkaran tidak punya sudut",
    ),
];

pub fn words(level: i16) -> Vec<Word> {
    let word = |english: &str, meaning: &str, shape: Shape, color: usize| Word {
        english: english.into(),
        meaning: meaning.into(),
        face: card(shape, color, false),
    };

    match level {
        1 => SHAPES[..6]
            .iter()
            .enumerate()
            .map(|(index, shape)| word(name(*shape).0, name(*shape).1, *shape, index % COLORS.len()))
            .collect(),
        2 => vec![
            word("three sides", "3 sisi", Shape::Segitiga, 0),
            word("four sides", "4 sisi", Shape::PersegiPanjang, 1),
            word("five points", "5 ujung", Shape::Bintang, 2),
            word("no corners", "tidak punya sudut", Shape::Lingkaran, 3),
            word("pentagon", "segi lima", Shape::SegiLima, 0),
            word("How many?", "Ada berapa?", Shape::Bintang, 1),
        ],
        _ => vec![
            word("What comes next?", "Apa yang berikutnya?", Shape::Bintang, 2),
            word("I see a circle.", "Aku melihat lingkaran.", Shape::Lingkaran, 0),
            word("red triangles", "segitiga merah", Shape::Segitiga, 0),
            word("blue squares", "persegi biru", Shape::Persegi, 1),
        ],
    }
}

pub fn generate(level: i16, variant: usize, rng: &mut Rng) -> Draft {
    match (level, variant) {
        (1, 0) => size_color_shape(rng),
        (1, 1) => shape_of_object(rng),
        (1, _) => find_all(rng),
        (2, 0) => described(rng),
        (2, 1) => how_many(rng),
        (2, _) => color_and_shape(rng),
        (_, 0) => {
            let (shape, color, sentence, meaning) = SENTENCES[rng.usize(..SENTENCES.len())];
            arrange(sentence, meaning, shown(shape, color), rng)
        }
        (_, 1) => what_comes_next(rng),
        (_, _) => find_all_colored(rng),
    }
}

/// Each wrong card differs in one thing: size, color or shape.
fn size_color_shape(rng: &mut Rng) -> Draft {
    let [shape, other_shape] = draw(&SHAPES[..CLEAR], rng);
    let [color, other_color] = draw(&[0, 1, 2, 3], rng);
    let small = rng.bool();
    let (size, size_meaning) = if small {
        ("small", "kecil")
    } else {
        ("big", "besar")
    };

    hear(
        "Dengarkan. Mana bentuknya?",
        &format!("a {size} {} {}", COLORS[color].0, name(shape).0),
        format!(
            "Artinya {} {} yang {size_meaning}.",
            name(shape).1,
            COLORS[color].1
        ),
        choose(
            card(shape, color, small),
            [
                card(shape, color, !small),
                card(shape, other_color, small),
                card(other_shape, color, small),
            ],
            rng,
        ),
    )
}

fn shape_of_object(rng: &mut Rng) -> Draft {
    let (object, shape) = OBJECTS[rng.usize(..OBJECTS.len())];
    let pool: Vec<Shape> = SHAPES
        .into_iter()
        .filter(|other| !look_alike(shape, *other))
        .collect();
    let others: [Shape; 2] = draw(&pool, rng);
    let sentence = |shape: Shape| format!("It is {}.", with_article(name(shape).0));
    let [first, second] = others.map(sentence);

    Draft {
        listen: Some("What shape is it?".into()),
        ..say(
            "Lihat bendanya, lalu jawab pertanyaannya.",
            Scene::Object { name: object.into() },
            &sentence(shape),
            [&first, &second],
            format!("Cari yang artinya {}.", name(shape).1),
            rng,
        )
    }
}

fn find_all(rng: &mut Rng) -> Draft {
    let wanted = SHAPES[rng.usize(..SHAPES.len() - 1)];
    let others: Vec<Shape> = SHAPES
        .into_iter()
        .filter(|other| !look_alike(wanted, *other))
        .collect();
    let tokens = (0..7)
        .map(|index| {
            let belongs = index < 3;
            let shape = if belongs {
                wanted
            } else {
                others[index % others.len()]
            };

            token(shape, rng.usize(..4), belongs, rng)
        })
        .collect();

    hear(
        "Dengarkan. Kumpulkan semua bentuk yang disebut.",
        &format!("Find all the {}s.", name(wanted).0),
        format!("Artinya cari semua {}.", name(wanted).1),
        sort(tokens, rng),
    )
}

fn described(rng: &mut Rng) -> Draft {
    let (shape, others, english, meaning) = DESCRIPTIONS[rng.usize(..DESCRIPTIONS.len())];
    let colors: [usize; 4] = draw(&[0, 1, 2, 3], rng);

    hear(
        "Dengarkan. Bentuk mana yang cocok?",
        english,
        format!("Artinya {meaning}."),
        choose(
            card(shape, colors[3], false),
            others
                .into_iter()
                .zip(colors)
                .map(|(shape, color)| card(shape, color, false)),
            rng,
        ),
    )
}

fn how_many(rng: &mut Rng) -> Draft {
    let [wanted, first, second] = draw(&SHAPES[..CLEAR], rng);
    let count = rng.usize(2..=5);
    let mut cells: Vec<Cell> = (0..8)
        .map(|index| Cell::Shape {
            shape: match index {
                _ if index < count => wanted,
                _ if index % 2 == 0 => first,
                _ => second,
            },
            color: rng.usize(..4),
        })
        .collect();
    rng.shuffle(&mut cells);

    Draft {
        scene: Scene::Sequence { cells },
        ..hear(
            "Dengarkan, lalu hitung bentuk yang disebut.",
            &format!("How many {}s are there?", name(wanted).0),
            format!("Artinya ada berapa {}?", name(wanted).1),
            number_cards(count, rng),
        )
    }
}

fn color_and_shape(rng: &mut Rng) -> Draft {
    let [shape, other_shape] = draw(&SHAPES[..5], rng);
    let [color, other_color] = draw(&[0, 1, 2, 3], rng);
    let sentence = |shape: Shape, color: usize| format!("It is a {} {}.", COLORS[color].0, name(shape).0);

    say(
        "Lihat bentuknya. Kalimat mana yang cocok?",
        shown(shape, color),
        &sentence(shape, color),
        [&sentence(shape, other_color), &sentence(other_shape, color)],
        format!("Cari yang artinya {} {}.", name(shape).1, COLORS[color].1),
        rng,
    )
}

fn what_comes_next(rng: &mut Rng) -> Draft {
    let [a, b, c] = draw(&SHAPES[..5], rng);
    let (row, next): (Vec<Shape>, Shape) = match rng.usize(..3) {
        0 => (vec![a, b, a, b, a], b),
        1 => (vec![a, b, c, a, b], c),
        _ => (vec![a, a, b, a, a], b),
    };
    let color_of = |shape: Shape| SHAPES.iter().position(|other| *other == shape).unwrap_or(0) % COLORS.len();
    let mut cells: Vec<Cell> = row
        .into_iter()
        .map(|shape| Cell::Shape {
            shape,
            color: color_of(shape),
        })
        .collect();
    cells.push(Cell::Blank);
    let named = |shape: Shape| with_article(name(shape).0);
    let others = [a, b, c].into_iter().filter(|shape| *shape != next);

    Draft {
        scene: Scene::Sequence { cells },
        after: Some(named(next)),
        ..hear(
            "Lihat polanya, lalu jawab pertanyaannya.",
            "What comes next?",
            "Artinya apa yang berikutnya? Sebut bentuknya satu per satu dari kiri.".into(),
            choose(
                word_card(&named(next)),
                others.map(|shape| word_card(&named(shape))),
                rng,
            ),
        )
    }
}

fn find_all_colored(rng: &mut Rng) -> Draft {
    let [shape, other_shape, third_shape] = draw(&SHAPES[..CLEAR], rng);
    let [color, other_color, third_color] = draw(&[0, 1, 2, 3], rng);
    let tokens = [
        (shape, color),
        (shape, color),
        (shape, color),
        (shape, other_color),
        (shape, third_color),
        (other_shape, color),
        (third_shape, color),
    ]
    .into_iter()
    .enumerate()
    .map(|(index, (shape, color))| token(shape, color, index < 3, rng))
    .collect();

    hear(
        "Dengarkan. Kumpulkan yang warna dan bentuknya cocok.",
        &format!("Find all the {} {}s.", COLORS[color].0, name(shape).0),
        format!("Artinya cari semua {} {}.", name(shape).1, COLORS[color].1),
        sort(tokens, rng),
    )
}

fn sort(mut tokens: Vec<Token>, rng: &mut Rng) -> Interaction {
    rng.shuffle(&mut tokens);

    Interaction::Sort {
        tokens,
        into: "Kotak".into(),
    }
}

fn token(shape: Shape, color: usize, belongs: bool, rng: &mut Rng) -> Token {
    Token {
        shape,
        color,
        size: rng.usize(..3),
        turn: [-20, -10, 0, 12, 25][rng.usize(..5)],
        belongs,
    }
}

fn card(shape: Shape, color: usize, small: bool) -> Card {
    Card::Shape {
        shape,
        color,
        label: None,
        small,
    }
}

fn shown(shape: Shape, color: usize) -> Scene {
    Scene::Shape {
        shape,
        color: Some(color),
    }
}

/// A square is also a rectangle, and a circle is close to an oval, so they never stand side by side as
/// right and wrong when only the name is asked.
fn look_alike(shape: Shape, other: Shape) -> bool {
    let kind = |shape: Shape| match shape {
        Shape::Persegi | Shape::PersegiPanjang => 1,
        Shape::Lingkaran | Shape::Oval => 2,
        Shape::Segitiga => 3,
        Shape::Bintang => 4,
        Shape::SegiLima => 5,
    };

    kind(shape) == kind(other)
}

fn with_article(word: &str) -> String {
    let article = if word.starts_with('o') { "an" } else { "a" };

    format!("{article} {word}")
}

fn name(shape: Shape) -> (&'static str, &'static str) {
    match shape {
        Shape::Lingkaran => ("circle", "lingkaran"),
        Shape::Segitiga => ("triangle", "segitiga"),
        Shape::Persegi => ("square", "persegi"),
        Shape::PersegiPanjang => ("rectangle", "persegi panjang"),
        Shape::SegiLima => ("pentagon", "segi lima"),
        Shape::Bintang => ("star", "bintang"),
        Shape::Oval => ("oval", "oval"),
    }
}
