//! The questions of Bahasa Inggris. Listening comes first: a child who has never heard English only needs
//! ears and pictures. The English text stays on screen as support, and the hint gives the meaning.

use fastrand::Rng;

use super::question::{Card, Group, Interaction, Item, Paint, Picked, Picture, Scene, Thing, Topic};

/// Something the child meets before the first question of a round: the picture, how it sounds, what it means.
#[derive(Clone, Debug, PartialEq, serde::Serialize)]
pub struct Word {
    pub english: String,
    pub meaning: String,
    pub face: Card,
}

/// Prompt, hint, scene, interaction and the English text that is read aloud after the prompt.
pub(super) type EnglishParts = (String, String, Scene, Interaction, Option<String>);

const FIRST_ANIMALS: [Thing; 6] = [
    Thing::Cat,
    Thing::Dog,
    Thing::Fish,
    Thing::Duck,
    Thing::Rabbit,
    Thing::Cow,
];
const MORE_ANIMALS: [Thing; 6] = [
    Thing::Elephant,
    Thing::Giraffe,
    Thing::Zebra,
    Thing::Penguin,
    Thing::Turtle,
    Thing::Butterfly,
];
const LAST_ANIMALS: [Thing; 6] = [
    Thing::Bird,
    Thing::Owl,
    Thing::Bat,
    Thing::Whale,
    Thing::Octopus,
    Thing::Capybara,
];

const FIRST_COLORS: [Paint; 4] = [Paint::Red, Paint::Blue, Paint::Yellow, Paint::Green];
const MORE_COLORS: [Paint; 6] = [
    Paint::Orange,
    Paint::Purple,
    Paint::Pink,
    Paint::Brown,
    Paint::Black,
    Paint::White,
];
const COLORED_THINGS: [Thing; 4] = [Thing::Ball, Thing::Car, Thing::Hat, Thing::Balloon];

const NUMBERS: [&str; 10] = [
    "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
];
const COUNTED: [Item; 4] = [Item::Apel, Item::Bebek, Item::Kucing, Item::Telur];

const SIZED: [Thing; 5] = [Thing::Cat, Thing::Dog, Thing::Rabbit, Thing::Duck, Thing::Cow];

/// What an animal has. Each pair fits together, and no other animal here has the same part.
const PARTS: [(Thing, &str, &str); 6] = [
    (Thing::Elephant, "It has a trunk.", "punya belalai"),
    (Thing::Giraffe, "It has a long neck.", "punya leher panjang"),
    (Thing::Zebra, "It has stripes.", "punya garis-garis"),
    (Thing::Turtle, "It has a shell.", "punya tempurung"),
    (Thing::Bird, "It has wings.", "punya sayap"),
    (Thing::Rabbit, "It has long ears.", "punya telinga panjang"),
];

const RIDDLES: [(Thing, &str, &str); 6] = [
    (
        Thing::Elephant,
        "It is big. It has a trunk.",
        "besar dan punya belalai",
    ),
    (
        Thing::Giraffe,
        "It is tall. It has a long neck.",
        "tinggi dan punya leher panjang",
    ),
    (
        Thing::Zebra,
        "It is black and white. It has stripes.",
        "hitam putih dan punya garis-garis",
    ),
    (
        Thing::Rabbit,
        "It is small. It has long ears.",
        "kecil dan punya telinga panjang",
    ),
    (
        Thing::Whale,
        "It is blue. It lives in the sea.",
        "biru dan tinggal di laut",
    ),
    (
        Thing::Owl,
        "It has wings. It has big eyes.",
        "punya sayap dan mata besar",
    ),
];

struct Trait {
    english: &'static str,
    meaning: &'static str,
    yes: &'static [Thing],
    no: &'static [Thing],
}

const TRAITS: [Trait; 3] = [
    Trait {
        english: "It can fly.",
        meaning: "bisa terbang",
        yes: &[Thing::Bird, Thing::Butterfly, Thing::Owl, Thing::Bat],
        no: &[
            Thing::Elephant,
            Thing::Giraffe,
            Thing::Penguin,
            Thing::Octopus,
            Thing::Cow,
        ],
    },
    Trait {
        english: "It lives in the sea.",
        meaning: "tinggal di laut",
        yes: &[Thing::Whale, Thing::Octopus, Thing::Turtle],
        no: &[
            Thing::Cow,
            Thing::Giraffe,
            Thing::Owl,
            Thing::Zebra,
            Thing::Elephant,
        ],
    },
    Trait {
        english: "It has four legs.",
        meaning: "punya 4 kaki",
        yes: &[Thing::Elephant, Thing::Giraffe, Thing::Zebra],
        no: &[
            Thing::Bird,
            Thing::Butterfly,
            Thing::Octopus,
            Thing::Whale,
            Thing::Owl,
        ],
    },
];

/// The words a round is about. Mathematics has none.
pub fn words(topic: Topic, level: i16) -> Vec<Word> {
    let animals = |things: &[Thing]| things.iter().map(|thing| animal_word(*thing)).collect();
    let colors = |paints: &[Paint]| paints.iter().map(|paint| paint_word(*paint)).collect();

    match (topic, level) {
        (Topic::Animals, 1) => animals(&FIRST_ANIMALS),
        (Topic::Animals, 2) => animals(&MORE_ANIMALS),
        (Topic::Animals, _) => animals(&LAST_ANIMALS),
        (Topic::Colors, 1) => colors(&FIRST_COLORS),
        (Topic::Colors, 2) => colors(&MORE_COLORS),
        (Topic::Colors, _) => [
            (Thing::Ball, Paint::Red),
            (Thing::Car, Paint::Blue),
            (Thing::Hat, Paint::Green),
            (Thing::Balloon, Paint::Yellow),
        ]
        .map(|(thing, paint)| {
            let picture = painted(thing, paint);
            word(&with_article(&described(picture)), &meaning_of(picture), picture)
        })
        .into(),
        (Topic::Numbers, 1) => (1..=5).map(number_word).collect(),
        (Topic::Numbers, 2) => (6..=10).map(number_word).collect(),
        (Topic::Numbers, _) => COUNTED
            .into_iter()
            .zip([1, 2, 3, 4])
            .map(|(item, count)| Word {
                english: counted(item, count),
                meaning: format!("{count} {}", counted_words(item).2),
                face: items(item, count),
            })
            .collect(),
        (Topic::DescribingAnimals, 1) => [
            (Thing::Dog, false),
            (Thing::Dog, true),
            (Thing::Cat, false),
            (Thing::Cat, true),
        ]
        .map(|(thing, small)| {
            let picture = Picture {
                small,
                ..plain(thing)
            };
            word(&with_article(&described(picture)), &meaning_of(picture), picture)
        })
        .into(),
        (Topic::DescribingAnimals, 2) => PARTS
            .map(|(thing, english, meaning)| word(english, &format!("Dia {meaning}."), plain(thing)))
            .into(),
        (Topic::DescribingAnimals, _) => [
            ("It can fly.", "Dia bisa terbang.", Thing::Bird),
            ("It lives in the sea.", "Dia tinggal di laut.", Thing::Whale),
            ("It has four legs.", "Dia punya 4 kaki.", Thing::Zebra),
            ("It is tall.", "Dia tinggi.", Thing::Giraffe),
            ("It is small.", "Dia kecil.", Thing::Rabbit),
            ("It has big eyes.", "Dia punya mata besar.", Thing::Owl),
        ]
        .map(|(english, meaning, thing)| word(english, meaning, plain(thing)))
        .into(),
        _ => Vec::new(),
    }
}

pub(super) fn generate(topic: Topic, level: i16, variant: usize, rng: &mut Rng) -> EnglishParts {
    match (topic, level, variant) {
        (Topic::Animals, 1, 0) => hear_animal(&FIRST_ANIMALS, rng),
        (Topic::Animals, 1, _) => gather_animal(rng),
        (Topic::Animals, 2, 0) => hear_animal(&MORE_ANIMALS, rng),
        (Topic::Animals, 2, _) => name_animal(&MORE_ANIMALS, rng),
        (Topic::Animals, _, 0) => spot_animal(rng),
        (Topic::Animals, _, _) => name_animal(&LAST_ANIMALS, rng),
        (Topic::Colors, 1, 0) => hear_color(&FIRST_COLORS, rng),
        (Topic::Colors, 1, _) => gather_color(rng),
        (Topic::Colors, 2, 0) => hear_color(&MORE_COLORS, rng),
        (Topic::Colors, 2, _) => name_color(rng),
        (Topic::Colors, _, 0) => hear_colored_thing(rng),
        (Topic::Colors, _, _) => name_colored_thing(rng),
        (Topic::Numbers, 1, 0) => hear_number(1, 5, rng),
        (Topic::Numbers, 1, _) => fetch_number(Item::Apel, "apel", 1..=5, "Meja", "Keranjang", rng),
        (Topic::Numbers, 2, 0) => hear_number(6, 10, rng),
        (Topic::Numbers, 2, _) => fetch_number(Item::Donat, "donat", 6..=10, "Meja", "Piring", rng),
        (Topic::Numbers, _, 0) => hear_counted(rng),
        (Topic::Numbers, _, _) => name_count(rng),
        (_, 1, 0) => hear_size(rng),
        (_, 1, _) => gather_size(rng),
        (_, 2, 0) => hear_part(rng),
        (_, 2, _) => name_part(rng),
        (_, _, 0) => riddle(rng),
        (_, _, _) => gather_trait(rng),
    }
}

fn hear_animal(pool: &[Thing], rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = draw::<_, 3>(pool, rng);

    (
        "Dengarkan. Mana gambarnya?".into(),
        format!("Artinya {}.", names(answer).1),
        Scene::None,
        choose(
            picture_card(plain(answer), names(answer).0),
            others.map(|thing| picture_card(plain(thing), names(thing).0)),
            rng,
        ),
        Some(names(answer).0.into()),
    )
}

fn gather_animal(rng: &mut Rng) -> EnglishParts {
    let [wanted, others @ ..] = draw::<_, 4>(&FIRST_ANIMALS, rng);
    let amount = rng.usize(2..=3);
    let (english, meaning) = names(wanted);

    let mut pictures = vec![picked(plain(wanted), english, true); amount];
    pictures.extend(others.map(|thing| picked(plain(thing), names(thing).0, false)));

    (
        "Dengarkan. Kumpulkan semua hewan yang disebut.".into(),
        format!("Artinya {meaning}. Cari semua {meaning}."),
        Scene::None,
        gather(pictures, rng),
        Some(english.into()),
    )
}

fn name_animal(pool: &[Thing], rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = draw::<_, 3>(pool, rng);
    let meaning = names(answer).1;

    (
        format!("Ini {meaning}. Apa bahasa Inggrisnya?"),
        format!("Dengarkan setiap kartu. Cari yang artinya {meaning}."),
        Scene::Picture {
            picture: plain(answer),
        },
        choose(
            word_card(names(answer).0),
            others.map(|thing| word_card(names(thing).0)),
            rng,
        ),
        None,
    )
}

fn spot_animal(rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = draw::<_, 3>(&LAST_ANIMALS, rng);

    (
        "Dengarkan. Hewan apa yang terlihat?".into(),
        format!("Artinya aku melihat {}.", names(answer).1),
        Scene::None,
        choose(
            picture_card(plain(answer), names(answer).0),
            others.map(|thing| picture_card(plain(thing), names(thing).0)),
            rng,
        ),
        Some(format!("I see {}.", with_article(names(answer).0))),
    )
}

fn hear_color(pool: &[Paint], rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = draw::<_, 3>(pool, rng);
    let card = |paint: Paint| picture_card(painted(Thing::Paint, paint), shade(paint).0);

    (
        "Dengarkan. Mana warnanya?".into(),
        format!("Artinya {}.", shade(answer).1),
        Scene::None,
        choose(card(answer), others.map(card), rng),
        Some(shade(answer).0.into()),
    )
}

fn gather_color(rng: &mut Rng) -> EnglishParts {
    let [wanted, others @ ..] = draw::<_, 4>(&FIRST_COLORS, rng);
    let amount = rng.usize(2..=3);
    let (english, meaning) = shade(wanted);

    let mut pictures = vec![picked(painted(Thing::Balloon, wanted), english, true); amount];
    pictures.extend(others.map(|paint| picked(painted(Thing::Balloon, paint), shade(paint).0, false)));

    (
        "Dengarkan. Kumpulkan balon yang warnanya disebut.".into(),
        format!("Artinya {meaning}. Cari semua balon {meaning}."),
        Scene::None,
        gather(pictures, rng),
        Some(english.into()),
    )
}

fn name_color(rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = draw::<_, 3>(&MORE_COLORS, rng);
    let meaning = shade(answer).1;

    (
        format!("Warna balon ini {meaning}. Apa bahasa Inggrisnya?"),
        format!("Dengarkan setiap kartu. Cari yang artinya {meaning}."),
        Scene::Picture {
            picture: painted(Thing::Balloon, answer),
        },
        choose(
            word_card(shade(answer).0),
            others.map(|paint| word_card(shade(paint).0)),
            rng,
        ),
        None,
    )
}

/// The right thing, the same thing in another color, and another thing in the same color.
fn three_colored(rng: &mut Rng) -> [Picture; 3] {
    let [thing, other_thing] = draw(&COLORED_THINGS, rng);
    let [paint, other_paint] = draw(&FIRST_COLORS, rng);

    [
        painted(thing, paint),
        painted(thing, other_paint),
        painted(other_thing, paint),
    ]
}

fn hear_colored_thing(rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = three_colored(rng);
    let card = |picture: Picture| picture_card(picture, &described(picture));

    (
        "Dengarkan. Mana gambarnya?".into(),
        format!("Artinya {}.", meaning_of(answer)),
        Scene::None,
        choose(card(answer), others.map(card), rng),
        Some(with_article(&described(answer))),
    )
}

fn name_colored_thing(rng: &mut Rng) -> EnglishParts {
    let [answer, others @ ..] = three_colored(rng);
    let meaning = meaning_of(answer);
    let card = |picture: Picture| word_card(&with_article(&described(picture)));

    (
        format!("Ini {meaning}. Apa bahasa Inggrisnya?"),
        "Dengarkan setiap kartu. Warna dan bendanya harus cocok.".into(),
        Scene::Picture { picture: answer },
        choose(card(answer), others.map(card), rng),
        None,
    )
}

fn hear_number(from: usize, to: usize, rng: &mut Rng) -> EnglishParts {
    let pool: Vec<usize> = (from..=to).collect();
    let mut shown: [usize; 3] = draw(&pool, rng);
    let answer = shown[0];
    shown.sort_unstable();

    (
        "Dengarkan. Angka berapa itu?".into(),
        format!("Artinya {answer}."),
        Scene::None,
        Interaction::Choice {
            correct: shown.iter().position(|value| *value == answer).unwrap_or(0),
            cards: shown.map(|value| Card::Number { value }).into(),
        },
        Some(NUMBERS[answer - 1].into()),
    )
}

fn fetch_number(
    item: Item,
    meaning: &str,
    range: std::ops::RangeInclusive<usize>,
    from: &str,
    into: &str,
    rng: &mut Rng,
) -> EnglishParts {
    let target = rng.usize(range);

    (
        format!(
            "Dengarkan angkanya. Taruh {meaning} sebanyak itu di {}.",
            into.to_lowercase()
        ),
        format!("Artinya {target}. Hitung {meaning} di {}.", into.to_lowercase()),
        Scene::None,
        Interaction::Fill {
            item,
            have: 0,
            supply: target + 2,
            target,
            from: from.into(),
            into: into.into(),
        },
        Some(NUMBERS[target - 1].into()),
    )
}

fn hear_counted(rng: &mut Rng) -> EnglishParts {
    let [item, other_item] = draw(&COUNTED, rng);
    let count = rng.usize(2..=5);
    let other_count = if rng.bool() { count + 1 } else { count - 1 };

    (
        "Dengarkan. Mana gambarnya?".into(),
        format!("Artinya {count} {}.", counted_words(item).2),
        Scene::None,
        choose(
            items(item, count),
            [items(item, other_count), items(other_item, count)],
            rng,
        ),
        Some(counted(item, count)),
    )
}

fn name_count(rng: &mut Rng) -> EnglishParts {
    let item = COUNTED[rng.usize(..COUNTED.len())];
    let correct = rng.usize(..3);
    let count = rng.usize(4..=8);

    (
        "Ada berapa? Pilih bahasa Inggrisnya.".into(),
        "Sentuh gambarnya satu per satu. Dengarkan hitungannya.".into(),
        Scene::Groups {
            groups: vec![Group {
                item,
                count,
                label: None,
                leaving: 0,
                boxed: false,
            }],
        },
        Interaction::Choice {
            correct,
            cards: [0, 1, 2]
                .map(|index| word_card(NUMBERS[count + index - correct - 1]))
                .into(),
        },
        None,
    )
}

fn hear_size(rng: &mut Rng) -> EnglishParts {
    let [thing, other] = draw(&SIZED, rng);
    let small = rng.bool();
    let sized = |thing: Thing, small: bool| Picture {
        small,
        ..plain(thing)
    };
    let card = |picture: Picture| picture_card(picture, &described(picture));
    let answer = sized(thing, small);

    (
        "Dengarkan. Mana gambarnya?".into(),
        format!("Artinya {}.", meaning_of(answer)),
        Scene::None,
        choose(
            card(answer),
            [card(sized(thing, !small)), card(sized(other, small))],
            rng,
        ),
        Some(with_article(&described(answer))),
    )
}

fn gather_size(rng: &mut Rng) -> EnglishParts {
    let small = rng.bool();
    let (english, meaning) = if small {
        ("small", "kecil")
    } else {
        ("big", "besar")
    };
    let pictures = draw::<_, 3>(&SIZED, rng)
        .into_iter()
        .flat_map(|thing| {
            [false, true].map(|size| {
                let picture = Picture {
                    small: size,
                    ..plain(thing)
                };
                picked(picture, &with_article(&described(picture)), size == small)
            })
        })
        .collect();

    (
        "Dengarkan. Kumpulkan semua hewan yang cocok.".into(),
        format!("Artinya {meaning}. Cari semua hewan yang {meaning}."),
        Scene::None,
        gather(pictures, rng),
        Some(english.into()),
    )
}

fn hear_part(rng: &mut Rng) -> EnglishParts {
    let [(answer, english, meaning), others @ ..] = draw::<_, 3>(&PARTS, rng);

    (
        "Dengarkan. Hewan mana yang cocok?".into(),
        format!("Artinya dia {meaning}."),
        Scene::None,
        choose(
            picture_card(plain(answer), names(answer).0),
            others.map(|(thing, ..)| picture_card(plain(thing), names(thing).0)),
            rng,
        ),
        Some(english.into()),
    )
}

fn name_part(rng: &mut Rng) -> EnglishParts {
    let [(answer, english, meaning), others @ ..] = draw::<_, 3>(&PARTS, rng);
    let name = names(answer).1;

    (
        format!("Ini {name}. Kalimat mana yang cocok?"),
        format!("Dengarkan setiap kartu. Ingat, {name} {meaning}."),
        Scene::Picture {
            picture: plain(answer),
        },
        choose(
            word_card(english),
            others.map(|(_, english, _)| word_card(english)),
            rng,
        ),
        None,
    )
}

fn riddle(rng: &mut Rng) -> EnglishParts {
    let [(answer, english, meaning), others @ ..] = draw::<_, 3>(&RIDDLES, rng);

    (
        "Dengarkan teka-teki ini. Hewan apa dia?".into(),
        format!("Artinya dia {meaning}."),
        Scene::None,
        choose(
            picture_card(plain(answer), names(answer).0),
            others.map(|(thing, ..)| picture_card(plain(thing), names(thing).0)),
            rng,
        ),
        Some(english.into()),
    )
}

fn gather_trait(rng: &mut Rng) -> EnglishParts {
    let Trait {
        english,
        meaning,
        yes,
        no,
    } = TRAITS[rng.usize(..TRAITS.len())];
    let mut pictures: Vec<Picked> = draw::<_, 3>(yes, rng)
        .into_iter()
        .map(|thing| picked(plain(thing), names(thing).0, true))
        .collect();
    pictures.extend(draw::<_, 3>(no, rng).map(|thing| picked(plain(thing), names(thing).0, false)));

    (
        "Dengarkan. Kumpulkan semua hewan yang cocok.".into(),
        format!("Artinya dia {meaning}. Cari semua yang {meaning}."),
        Scene::None,
        gather(pictures, rng),
        Some(english.into()),
    )
}

/// `N` different things from the pool, in random order.
fn draw<T: Copy, const N: usize>(pool: &[T], rng: &mut Rng) -> [T; N] {
    let mut order: Vec<usize> = (0..pool.len()).collect();
    rng.shuffle(&mut order);

    std::array::from_fn(|index| pool[order[index]])
}

fn choose(answer: Card, others: [Card; 2], rng: &mut Rng) -> Interaction {
    let correct = rng.usize(..3);
    let mut cards = Vec::from(others);
    rng.shuffle(&mut cards);
    cards.insert(correct, answer);

    Interaction::Choice { cards, correct }
}

fn gather(mut pictures: Vec<Picked>, rng: &mut Rng) -> Interaction {
    rng.shuffle(&mut pictures);

    Interaction::Gather {
        pictures,
        into: "Kumpulkan di sini".into(),
    }
}

fn picked(picture: Picture, word: &str, belongs: bool) -> Picked {
    Picked {
        picture,
        word: word.into(),
        belongs,
    }
}

fn plain(thing: Thing) -> Picture {
    Picture {
        thing,
        paint: None,
        small: false,
    }
}

fn painted(thing: Thing, paint: Paint) -> Picture {
    Picture {
        paint: Some(paint),
        ..plain(thing)
    }
}

fn picture_card(picture: Picture, word: &str) -> Card {
    Card::Picture {
        picture,
        word: word.into(),
    }
}

fn word_card(text: &str) -> Card {
    Card::Word { text: text.into() }
}

fn items(item: Item, count: usize) -> Card {
    Card::Items {
        item,
        count,
        label: String::new(),
        large: count <= 3,
    }
}

fn word(english: &str, meaning: &str, picture: Picture) -> Word {
    Word {
        english: english.into(),
        meaning: meaning.into(),
        face: picture_card(picture, english),
    }
}

fn animal_word(thing: Thing) -> Word {
    let (english, meaning) = names(thing);

    word(english, meaning, plain(thing))
}

fn paint_word(paint: Paint) -> Word {
    let (english, meaning) = shade(paint);

    word(english, meaning, painted(Thing::Paint, paint))
}

fn number_word(value: usize) -> Word {
    Word {
        english: NUMBERS[value - 1].into(),
        meaning: value.to_string(),
        face: Card::Number { value },
    }
}

fn counted(item: Item, count: usize) -> String {
    let (one, many, _) = counted_words(item);

    format!("{} {}", NUMBERS[count - 1], if count == 1 { one } else { many })
}

fn counted_words(item: Item) -> (&'static str, &'static str, &'static str) {
    match item {
        Item::Bebek => ("duck", "ducks", "bebek"),
        Item::Kucing => ("cat", "cats", "kucing"),
        Item::Telur => ("egg", "eggs", "telur"),
        _ => ("apple", "apples", "apel"),
    }
}

fn with_article(words: &str) -> String {
    let article = if words.starts_with(['a', 'e', 'i', 'o', 'u']) {
        "an"
    } else {
        "a"
    };

    format!("{article} {words}")
}

/// "red ball", "small dog" or "big dog".
fn described(picture: Picture) -> String {
    let name = names(picture.thing).0;

    match (picture.paint, picture.small) {
        (Some(paint), _) => format!("{} {name}", shade(paint).0),
        (None, true) => format!("small {name}"),
        (None, false) => format!("big {name}"),
    }
}

/// The same in Indonesian, where the noun comes first.
fn meaning_of(picture: Picture) -> String {
    let name = names(picture.thing).1;

    match (picture.paint, picture.small) {
        (Some(paint), _) => format!("{name} {}", shade(paint).1),
        (None, true) => format!("{name} kecil"),
        (None, false) => format!("{name} besar"),
    }
}

fn shade(paint: Paint) -> (&'static str, &'static str) {
    match paint {
        Paint::Red => ("red", "merah"),
        Paint::Blue => ("blue", "biru"),
        Paint::Yellow => ("yellow", "kuning"),
        Paint::Green => ("green", "hijau"),
        Paint::Orange => ("orange", "oranye"),
        Paint::Purple => ("purple", "ungu"),
        Paint::Pink => ("pink", "merah muda"),
        Paint::Brown => ("brown", "cokelat"),
        Paint::Black => ("black", "hitam"),
        Paint::White => ("white", "putih"),
    }
}

fn names(thing: Thing) -> (&'static str, &'static str) {
    match thing {
        Thing::Cat => ("cat", "kucing"),
        Thing::Dog => ("dog", "anjing"),
        Thing::Fish => ("fish", "ikan"),
        Thing::Duck => ("duck", "bebek"),
        Thing::Rabbit => ("rabbit", "kelinci"),
        Thing::Cow => ("cow", "sapi"),
        Thing::Bird => ("bird", "burung"),
        Thing::Elephant => ("elephant", "gajah"),
        Thing::Giraffe => ("giraffe", "jerapah"),
        Thing::Zebra => ("zebra", "zebra"),
        Thing::Penguin => ("penguin", "penguin"),
        Thing::Turtle => ("turtle", "penyu"),
        Thing::Butterfly => ("butterfly", "kupu-kupu"),
        Thing::Owl => ("owl", "burung hantu"),
        Thing::Bat => ("bat", "kelelawar"),
        Thing::Whale => ("whale", "paus"),
        Thing::Octopus => ("octopus", "gurita"),
        Thing::Capybara => ("capybara", "kapibara"),
        Thing::Paint => ("paint", "cat"),
        Thing::Balloon => ("balloon", "balon"),
        Thing::Ball => ("ball", "bola"),
        Thing::Car => ("car", "mobil"),
        Thing::Hat => ("hat", "topi"),
    }
}
