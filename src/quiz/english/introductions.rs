use fastrand::Rng;

use super::{
    Asked, Draft, Phrase, Story, Talk, Unfinished, Word, arrange, choose, draw, find_meaning, finish, hear,
    meet, meet_picture, number_cards, picture_card, plain, story, talk,
};
use crate::quiz::question::{Card, Paint, Picture, Scene, Thing};

const KIDS: [(Thing, &str); 4] = [
    (Thing::Rani, "Rani"),
    (Thing::Budi, "Budi"),
    (Thing::Sari, "Sari"),
    (Thing::Dimas, "Dimas"),
];

const LIKES: [(Thing, &str, &str); 4] = [
    (Thing::Cat, "cats", "kucing"),
    (Thing::Dog, "dogs", "anjing"),
    (Thing::Rabbit, "rabbits", "kelinci"),
    (Thing::Car, "cars", "mobil"),
];

const NUMBERS: [&str; 5] = ["five", "six", "seven", "eight", "nine"];

const PHRASES: [Phrase; 8] = [
    (
        "What is your name?",
        "Siapa namamu?",
        "Kalimat ini menanyakan nama.",
    ),
    (
        "My name is Rani.",
        "Namaku Rani.",
        "Kalimat ini menyebut sebuah nama.",
    ),
    (
        "How old are you?",
        "Berapa umurmu?",
        "Kalimat ini menanyakan umur.",
    ),
    (
        "I am seven years old.",
        "Umurku 7 tahun.",
        "Kalimat ini menyebut umur.",
    ),
    (
        "Nice to meet you.",
        "Senang bertemu denganmu.",
        "Ini diucapkan saat baru berkenalan.",
    ),
    (
        "I am from Indonesia.",
        "Aku dari Indonesia.",
        "Kalimat ini menyebut nama negara.",
    ),
    (
        "This is my friend.",
        "Ini temanku.",
        "Ini diucapkan saat mengenalkan orang lain.",
    ),
    (
        "I like rabbits.",
        "Aku suka kelinci.",
        "Kalimat ini menyebut hewan kesukaan.",
    ),
];

const ANSWERS: [Talk; 6] = [
    Talk {
        lines: &[(Thing::Budi, Some("What is your name?")), (Thing::Sari, None)],
        answer: "My name is Sari.",
        wrong: ["I am seven years old.", "I am from Indonesia."],
        hint: "Budi menanyakan nama. Cari jawaban yang menyebut nama.",
    },
    Talk {
        lines: &[(Thing::Rani, Some("How old are you?")), (Thing::Budi, None)],
        answer: "I am eight years old.",
        wrong: ["My name is Budi.", "I am fine, thank you."],
        hint: "Rani menanyakan umur. Cari jawaban yang menyebut umur.",
    },
    Talk {
        lines: &[(Thing::Dimas, Some("Where are you from?")), (Thing::Rani, None)],
        answer: "I am from Indonesia.",
        wrong: ["I like cats.", "I am six years old."],
        hint: "Dimas menanyakan asal. Cari jawaban yang menyebut negara.",
    },
    Talk {
        lines: &[(Thing::Sari, Some("What do you like?")), (Thing::Dimas, None)],
        answer: "I like rabbits.",
        wrong: ["I am from Indonesia.", "My name is Dimas."],
        hint: "Sari menanyakan kesukaan. Cari jawaban yang menyebut kesukaan.",
    },
    Talk {
        lines: &[(Thing::Rani, Some("Who is this?")), (Thing::Budi, None)],
        answer: "This is my friend, Dimas.",
        wrong: ["I am eight years old.", "I like cats."],
        hint: "Rani menanyakan orang lain. Cari jawaban yang mengenalkan teman.",
    },
    Talk {
        lines: &[(Thing::Sari, Some("Nice to meet you.")), (Thing::Dimas, None)],
        answer: "Nice to meet you, too.",
        wrong: ["I am seven years old.", "This is my friend."],
        hint: "Sari senang berkenalan. Balas dengan kalimat yang mirip.",
    },
];

const QUESTIONS: [Talk; 4] = [
    Talk {
        lines: &[(Thing::Budi, None), (Thing::Sari, Some("My name is Sari."))],
        answer: "What is your name?",
        wrong: ["How old are you?", "Where are you from?"],
        hint: "Sari menyebut nama. Cari pertanyaan tentang nama.",
    },
    Talk {
        lines: &[(Thing::Rani, None), (Thing::Dimas, Some("I am eight years old."))],
        answer: "How old are you?",
        wrong: ["What is your name?", "What do you like?"],
        hint: "Dimas menyebut umur. Cari pertanyaan tentang umur.",
    },
    Talk {
        lines: &[(Thing::Dimas, None), (Thing::Rani, Some("I am from Indonesia."))],
        answer: "Where are you from?",
        wrong: ["How old are you?", "What do you like?"],
        hint: "Rani menyebut negara. Cari pertanyaan tentang asal.",
    },
    Talk {
        lines: &[(Thing::Sari, None), (Thing::Budi, Some("I like cats."))],
        answer: "What do you like?",
        wrong: ["What is your name?", "Where are you from?"],
        hint: "Budi menyebut kesukaan. Cari pertanyaan tentang kesukaan.",
    },
];

const CAT: Picture = plain(Thing::Cat);
const DOG: Picture = plain(Thing::Dog);
const RABBIT: Picture = plain(Thing::Rabbit);
const CAR: Picture = plain(Thing::Car);

const fn colored(paint: Paint) -> Picture {
    Picture {
        paint: Some(paint),
        ..plain(Thing::Paint)
    }
}

const SHORT_STORIES: [Story; 4] = [
    Story {
        text: "Hello! My name is Sari. I am six years old. I like rabbits.",
        questions: &[
            (
                "Umur Sari berapa?",
                Asked::Number(6),
                "Dengarkan angka yang disebut Sari.",
            ),
            (
                "Sari suka apa?",
                Asked::Pictures(RABBIT, &[CAT, DOG, CAR]),
                "Dengarkan kalimat terakhir Sari.",
            ),
        ],
    },
    Story {
        text: "Hi! My name is Budi. I am eight years old. I like cars.",
        questions: &[
            (
                "Umur Budi berapa?",
                Asked::Number(8),
                "Dengarkan angka yang disebut Budi.",
            ),
            (
                "Budi suka apa?",
                Asked::Pictures(CAR, &[CAT, DOG, RABBIT]),
                "Dengarkan kalimat terakhir Budi.",
            ),
        ],
    },
    Story {
        text: "Hello! I am Rani. I am from Indonesia. I am seven years old. I like cats.",
        questions: &[
            (
                "Umur Rani berapa?",
                Asked::Number(7),
                "Dengarkan angka yang disebut Rani.",
            ),
            (
                "Rani suka apa?",
                Asked::Pictures(CAT, &[RABBIT, DOG, CAR]),
                "Dengarkan kalimat terakhir Rani.",
            ),
        ],
    },
    Story {
        text: "Hi! I am Dimas. I like dogs. I am nine years old.",
        questions: &[
            (
                "Umur Dimas berapa?",
                Asked::Number(9),
                "Dengarkan angka yang disebut Dimas.",
            ),
            (
                "Dimas suka apa?",
                Asked::Pictures(DOG, &[CAT, RABBIT, CAR]),
                "Dengarkan kalimat kedua.",
            ),
        ],
    },
];

const LONG_STORIES: [Story; 4] = [
    Story {
        text: "Hello, I am Dimas. I am eight years old. My friend is Rani. She is seven years old.",
        questions: &[
            (
                "Umur Rani berapa?",
                Asked::Number(7),
                "Rani disebut setelah Dimas. Dengarkan angka yang kedua.",
            ),
            (
                "Umur Dimas berapa?",
                Asked::Number(8),
                "Dimas menyebut umurnya lebih dulu.",
            ),
        ],
    },
    Story {
        text: "My name is Sari. I like cats, but I do not like dogs. My friend Budi likes rabbits.",
        questions: &[
            (
                "Sari tidak suka apa?",
                Asked::Pictures(DOG, &[CAT, RABBIT]),
                "Sari suka kucing, tetapi ada satu hewan yang tidak dia suka.",
            ),
            (
                "Budi suka apa?",
                Asked::Pictures(RABBIT, &[CAT, DOG]),
                "Budi disebut di kalimat terakhir.",
            ),
        ],
    },
    Story {
        text: "I am Budi. I have three cats and one rabbit. I love my cats.",
        questions: &[
            (
                "Budi punya berapa kucing?",
                Asked::Number(3),
                "Dengarkan angka sebelum kata kucing.",
            ),
            (
                "Budi punya berapa kelinci?",
                Asked::Number(1),
                "Dengarkan angka sebelum kata kelinci.",
            ),
        ],
    },
    Story {
        text: "I am Rani. I have a red car and a blue ball.",
        questions: &[
            (
                "Apa warna bola Rani?",
                Asked::Pictures(
                    colored(Paint::Blue),
                    &[colored(Paint::Red), colored(Paint::Yellow)],
                ),
                "Mobilnya merah. Dengarkan lagi warna bolanya.",
            ),
            (
                "Apa warna mobil Rani?",
                Asked::Pictures(
                    colored(Paint::Red),
                    &[colored(Paint::Blue), colored(Paint::Yellow)],
                ),
                "Bolanya biru. Dengarkan lagi warna mobilnya.",
            ),
        ],
    },
];

const SENTENCES: [(Thing, &str, &str); 6] = [
    (Thing::Budi, "My name is Budi.", "namaku Budi"),
    (Thing::Sari, "I am seven years old.", "umurku 7 tahun"),
    (Thing::Rani, "I am from Indonesia.", "aku dari Indonesia"),
    (Thing::Dimas, "What is your name?", "siapa namamu"),
    (Thing::Sari, "Nice to meet you.", "senang bertemu denganmu"),
    (Thing::Budi, "This is my best friend.", "ini sahabatku"),
];

const UNFINISHED: [Unfinished; 6] = [
    Unfinished {
        start: "I am seven years",
        end: "old",
        wrong: ["name", "friend"],
        meaning: "umurku 7 tahun",
    },
    Unfinished {
        start: "Hello! My name is",
        end: "Rani",
        wrong: ["seven", "old"],
        meaning: "halo, namaku Rani",
    },
    Unfinished {
        start: "It is nice to meet",
        end: "you",
        wrong: ["name", "old"],
        meaning: "senang bertemu denganmu",
    },
    Unfinished {
        start: "I am from",
        end: "Indonesia",
        wrong: ["seven", "friend"],
        meaning: "aku dari Indonesia",
    },
    Unfinished {
        start: "This is Dimas. He is my best",
        end: "friend",
        wrong: ["name", "old"],
        meaning: "ini Dimas, dia sahabatku",
    },
    Unfinished {
        start: "I like dogs, but I do not like",
        end: "cats",
        wrong: ["seven", "name"],
        meaning: "aku suka anjing, tetapi tidak suka kucing",
    },
];

pub fn words(level: i16) -> Vec<Word> {
    match level {
        1 => vec![
            meet("My name is Rani.", "Namaku Rani.", Thing::Rani),
            meet("What is your name?", "Siapa namamu?", Thing::Budi),
            Word {
                english: "I am seven years old.".into(),
                meaning: "Umurku 7 tahun.".into(),
                face: Card::Number { value: 7 },
            },
            meet_picture(
                "I like cats.",
                "Aku suka kucing.",
                liking(Thing::Sari, Thing::Cat),
            ),
            meet("I am from Indonesia.", "Aku dari Indonesia.", Thing::Dimas),
            meet("Nice to meet you.", "Senang bertemu denganmu.", Thing::Sari),
        ],
        2 => vec![
            meet("How old are you?", "Berapa umurmu?", Thing::Rani),
            meet("Where are you from?", "Kamu dari mana?", Thing::Dimas),
            meet("What do you like?", "Kamu suka apa?", Thing::Sari),
            meet("Who is this?", "Siapa ini?", Thing::Budi),
            meet("This is my friend.", "Ini temanku.", Thing::Dimas),
            meet(
                "Nice to meet you, too.",
                "Senang bertemu denganmu juga.",
                Thing::Rani,
            ),
        ],
        _ => vec![
            meet("She is my friend.", "Dia temanku. Dia perempuan.", Thing::Rani),
            meet("He is my friend.", "Dia temanku. Dia laki-laki.", Thing::Dimas),
            meet_picture(
                "I have a cat.",
                "Aku punya kucing.",
                liking(Thing::Budi, Thing::Cat),
            ),
            meet("I do not like dogs.", "Aku tidak suka anjing.", Thing::Dog),
        ],
    }
}

pub fn generate(level: i16, variant: usize, rng: &mut Rng) -> Draft {
    match (level, variant) {
        (1, 0) => who_is_talking(rng),
        (1, 1) => find_meaning(&PHRASES, rng),
        (1, _) => how_old(rng),
        (2, 0) => talk("Dengarkan. Apa jawaban yang cocok?", &ANSWERS, rng),
        (2, 1) => talk("Dengarkan jawabannya. Apa pertanyaannya?", &QUESTIONS, rng),
        (2, _) => story(&SHORT_STORIES, rng),
        (_, 0) => {
            let (kid, sentence, meaning) = SENTENCES[rng.usize(..SENTENCES.len())];
            arrange(sentence, meaning, Scene::Picture { picture: plain(kid) }, rng)
        }
        (_, 1) => finish(&UNFINISHED, rng),
        (_, _) => story(&LONG_STORIES, rng),
    }
}

/// Both the name and the favourite have to fit.
fn who_is_talking(rng: &mut Rng) -> Draft {
    let [(kid, name), (other_kid, other_name)] = draw(&KIDS, rng);
    let [(thing, likes, meaning), (other_thing, other_likes, _)] = draw(&LIKES, rng);
    let card = |kid, thing, name, likes| picture_card(liking(kid, thing), &format!("{name}, {likes}"));

    hear(
        "Dengarkan. Siapa yang bicara?",
        &format!("My name is {name}. I like {likes}."),
        format!("Artinya namaku {name}. Aku suka {meaning}."),
        choose(
            card(kid, thing, name, likes),
            [
                card(kid, other_thing, name, other_likes),
                card(other_kid, thing, other_name, likes),
                card(other_kid, other_thing, other_name, other_likes),
            ],
            rng,
        ),
    )
}

fn how_old(rng: &mut Rng) -> Draft {
    let index = rng.usize(..NUMBERS.len());
    let age = index + 5;

    hear(
        "Dengarkan. Berapa umurnya?",
        &format!("I am {} years old.", NUMBERS[index]),
        format!("Artinya umurku {age} tahun."),
        number_cards(age, rng),
    )
}

fn liking(kid: Thing, thing: Thing) -> Picture {
    Picture {
        with: Some(thing),
        ..plain(kid)
    }
}
