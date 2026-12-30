use fastrand::Rng;

use super::{
    Asked, Draft, Story, Unfinished, Word, arrange, choose, draw, finish, gather, hear, meet, meet_picture,
    picture_card, plain, say, story,
};
use crate::quiz::question::{Picked, Picture, Scene, Thing};

struct Member {
    who: Thing,
    english: &'static str,
    meaning: &'static str,
    /// How the child would introduce this person in two sentences, and what that means.
    introduction: &'static str,
    introduced: &'static str,
}

const WOMEN: [Member; 3] = [
    Member {
        who: Thing::Mother,
        english: "mother",
        meaning: "ibu",
        introduction: "This is my mother. She is kind.",
        introduced: "ini ibuku, dia baik hati",
    },
    Member {
        who: Thing::Sister,
        english: "sister",
        meaning: "saudara perempuan",
        introduction: "This is my sister. She is young.",
        introduced: "ini saudara perempuanku, dia masih muda",
    },
    Member {
        who: Thing::Grandmother,
        english: "grandmother",
        meaning: "nenek",
        introduction: "This is my grandmother. She is old.",
        introduced: "ini nenekku, dia sudah tua",
    },
];

const MEN: [Member; 3] = [
    Member {
        who: Thing::Father,
        english: "father",
        meaning: "ayah",
        introduction: "This is my father. He is kind.",
        introduced: "ini ayahku, dia baik hati",
    },
    Member {
        who: Thing::Brother,
        english: "brother",
        meaning: "saudara laki-laki",
        introduction: "This is my brother. He is young.",
        introduced: "ini saudara laki-lakiku, dia masih muda",
    },
    Member {
        who: Thing::Grandfather,
        english: "grandfather",
        meaning: "kakek",
        introduction: "This is my grandfather. He is old.",
        introduced: "ini kakekku, dia sudah tua",
    },
];

const RELATIONS: [(Thing, [Thing; 3], &str, &str); 8] = [
    (
        Thing::Grandmother,
        [Thing::Mother, Thing::Sister, Thing::Grandfather],
        "She is my mother's mother.",
        "dia ibu dari ibuku",
    ),
    (
        Thing::Grandfather,
        [Thing::Father, Thing::Brother, Thing::Grandmother],
        "He is my father's father.",
        "dia ayah dari ayahku",
    ),
    (
        Thing::Grandmother,
        [Thing::Mother, Thing::Baby, Thing::Father],
        "She is my father's mother.",
        "dia ibu dari ayahku",
    ),
    (
        Thing::Grandfather,
        [Thing::Father, Thing::Mother, Thing::Brother],
        "He is my mother's father.",
        "dia ayah dari ibuku",
    ),
    (
        Thing::Father,
        [Thing::Grandfather, Thing::Brother, Thing::Mother],
        "He is my grandmother's son. I am his child.",
        "dia anak nenekku, dan aku anaknya",
    ),
    (
        Thing::Baby,
        [Thing::Grandfather, Thing::Mother, Thing::Father],
        "I am very small. I cannot walk. I drink milk.",
        "aku kecil sekali, belum bisa berjalan, dan minum susu",
    ),
    (
        Thing::Sister,
        [Thing::Brother, Thing::Grandmother, Thing::Mother],
        "She is a girl. My mother is her mother, too.",
        "dia anak perempuan, dan ibuku juga ibunya",
    ),
    (
        Thing::Brother,
        [Thing::Sister, Thing::Grandfather, Thing::Father],
        "He is a boy. My father is his father, too.",
        "dia anak laki-laki, dan ayahku juga ayahnya",
    ),
];

const MOTHER: Picture = plain(Thing::Mother);
const FATHER: Picture = plain(Thing::Father);
const SISTER: Picture = plain(Thing::Sister);
const BROTHER: Picture = plain(Thing::Brother);
const GRANDMOTHER: Picture = plain(Thing::Grandmother);
const GRANDFATHER: Picture = plain(Thing::Grandfather);

const SIBLINGS: [Story; 4] = [
    Story {
        text: "I have one brother and two sisters.",
        questions: &[
            (
                "Berapa saudara perempuannya?",
                Asked::Number(2),
                "Saudara laki-lakinya 1. Dengarkan angka yang kedua.",
            ),
            (
                "Berapa saudara laki-lakinya?",
                Asked::Number(1),
                "Saudara perempuannya 2. Dengarkan angka yang pertama.",
            ),
        ],
    },
    Story {
        text: "I have three brothers and one sister.",
        questions: &[
            (
                "Berapa saudara laki-lakinya?",
                Asked::Number(3),
                "Saudara perempuannya 1. Dengarkan angka yang pertama.",
            ),
            (
                "Berapa saudara perempuannya?",
                Asked::Number(1),
                "Saudara laki-lakinya 3. Dengarkan angka yang kedua.",
            ),
        ],
    },
    Story {
        text: "I have four sisters, but I have no brothers.",
        questions: &[(
            "Berapa saudara perempuannya?",
            Asked::Number(4),
            "Dia tidak punya saudara laki-laki. Dengarkan angkanya.",
        )],
    },
    Story {
        text: "My sister is five. My brother is nine.",
        questions: &[
            (
                "Umur saudara laki-lakinya berapa?",
                Asked::Number(9),
                "Saudara laki-lakinya disebut di kalimat kedua.",
            ),
            (
                "Umur saudara perempuannya berapa?",
                Asked::Number(5),
                "Saudara perempuannya disebut di kalimat pertama.",
            ),
        ],
    },
];

const STORIES: [Story; 4] = [
    Story {
        text: "My brother is nine. My sister is six. I am seven years old.",
        questions: &[
            (
                "Siapa yang paling tua?",
                Asked::Pictures(BROTHER, &[SISTER]),
                "Saudara perempuannya 6 tahun, dan dia sendiri 7 tahun.",
            ),
            (
                "Siapa yang paling muda?",
                Asked::Pictures(SISTER, &[BROTHER]),
                "Saudara laki-lakinya 9 tahun, dan dia sendiri 7 tahun.",
            ),
        ],
    },
    Story {
        text: "My grandmother cooks rice. My mother reads a book. My sister plays with a ball.",
        questions: &[
            (
                "Siapa yang memasak nasi?",
                Asked::Pictures(GRANDMOTHER, &[MOTHER, SISTER]),
                "Orang itu disebut di kalimat pertama.",
            ),
            (
                "Siapa yang membaca buku?",
                Asked::Pictures(MOTHER, &[GRANDMOTHER, SISTER]),
                "Orang itu disebut di kalimat kedua.",
            ),
            (
                "Siapa yang bermain bola?",
                Asked::Pictures(SISTER, &[GRANDMOTHER, MOTHER]),
                "Orang itu disebut di kalimat terakhir.",
            ),
        ],
    },
    Story {
        text: "I live with my father, my mother, my grandfather, and my two brothers.",
        questions: &[
            (
                "Siapa yang tidak disebut?",
                Asked::Pictures(GRANDMOTHER, &[FATHER, MOTHER, GRANDFATHER]),
                "Yang disebut ayah, ibu, kakek, dan saudara laki-laki.",
            ),
            (
                "Berapa saudara laki-lakinya?",
                Asked::Number(2),
                "Dengarkan angka di akhir kalimat.",
            ),
        ],
    },
    Story {
        text: "There are five people in my family. My father is tall, but my brother is taller.",
        questions: &[
            (
                "Ada berapa orang di keluarganya?",
                Asked::Number(5),
                "Dengarkan angka di kalimat pertama.",
            ),
            (
                "Siapa yang lebih tinggi?",
                Asked::Pictures(BROTHER, &[FATHER]),
                "Ayahnya tinggi, tetapi ada yang lebih tinggi lagi.",
            ),
        ],
    },
];

const SENTENCES: [(Thing, &str, &str); 6] = [
    (Thing::Mother, "I love my mother.", "aku sayang ibuku"),
    (Thing::Father, "My father is very tall.", "ayahku tinggi sekali"),
    (Thing::Grandmother, "She is my grandmother.", "dia nenekku"),
    (
        Thing::Sister,
        "My sister is seven years old.",
        "saudara perempuanku berumur 7 tahun",
    ),
    (Thing::Baby, "The baby is very small.", "bayi itu kecil sekali"),
    (
        Thing::Brother,
        "I have one brother.",
        "aku punya 1 saudara laki-laki",
    ),
];

const UNFINISHED: [Unfinished; 7] = [
    Unfinished {
        start: "My mother's sister is my",
        end: "aunt",
        wrong: ["uncle", "grandfather"],
        meaning: "saudara perempuan ibuku adalah bibiku",
    },
    Unfinished {
        start: "My father's brother is my",
        end: "uncle",
        wrong: ["aunt", "sister"],
        meaning: "saudara laki-laki ayahku adalah pamanku",
    },
    Unfinished {
        start: "My uncle's son is my",
        end: "cousin",
        wrong: ["father", "aunt"],
        meaning: "anak pamanku adalah sepupuku",
    },
    Unfinished {
        start: "My aunt's daughter is my",
        end: "cousin",
        wrong: ["mother", "uncle"],
        meaning: "anak bibiku adalah sepupuku",
    },
    Unfinished {
        start: "My father's mother is my",
        end: "grandmother",
        wrong: ["aunt", "brother"],
        meaning: "ibu dari ayahku adalah nenekku",
    },
    Unfinished {
        start: "My mother's father is my",
        end: "grandfather",
        wrong: ["uncle", "sister"],
        meaning: "ayah dari ibuku adalah kakekku",
    },
    Unfinished {
        start: "My mother's brother is my",
        end: "uncle",
        wrong: ["aunt", "grandmother"],
        meaning: "saudara laki-laki ibuku adalah pamanku",
    },
];

pub fn words(level: i16) -> Vec<Word> {
    match level {
        1 => WOMEN
            .iter()
            .zip(&MEN)
            .flat_map(|(woman, man)| [woman, man])
            .map(|member| meet(member.english, member.meaning, member.who))
            .collect(),
        2 => vec![
            meet("baby", "bayi", Thing::Baby),
            meet("my mother's mother", "ibu dari ibuku", Thing::Grandmother),
            meet("my father's father", "ayah dari ayahku", Thing::Grandfather),
            meet("He is old.", "Dia sudah tua. Dia laki-laki.", Thing::Grandfather),
            meet("She is young.", "Dia masih muda. Dia perempuan.", Thing::Sister),
            meet_picture(
                "I have two sisters.",
                "Aku punya 2 saudara perempuan.",
                Picture {
                    with: Some(Thing::Rani),
                    ..plain(Thing::Sister)
                },
            ),
        ],
        _ => vec![
            meet("aunt", "bibi", Thing::Aunt),
            meet("uncle", "paman", Thing::Uncle),
            meet("cousin", "sepupu", Thing::Dimas),
            meet("my uncle's son", "anak laki-laki pamanku", Thing::Dimas),
        ],
    }
}

pub fn generate(level: i16, variant: usize, rng: &mut Rng) -> Draft {
    match (level, variant) {
        (1, 0) => introduced(rng),
        (1, 1) => name_member(rng),
        (1, _) => she_or_he(rng),
        (2, 0) => {
            let (answer, others, english, meaning) = RELATIONS[rng.usize(..RELATIONS.len())];
            hear(
                "Dengarkan. Siapa orang ini?",
                english,
                format!("Artinya {meaning}."),
                choose(
                    picture_card(plain(answer), name(answer)),
                    others.map(|who| picture_card(plain(who), name(who))),
                    rng,
                ),
            )
        }
        (2, 1) => introduce(rng),
        (2, _) => story(&SIBLINGS, rng),
        (_, 0) => {
            let (who, sentence, meaning) = SENTENCES[rng.usize(..SENTENCES.len())];
            arrange(sentence, meaning, Scene::Picture { picture: plain(who) }, rng)
        }
        (_, 1) => finish(&UNFINISHED, rng),
        (_, _) => story(&STORIES, rng),
    }
}

fn members<const N: usize>(rng: &mut Rng) -> [&'static Member; N] {
    let everyone: Vec<&'static Member> = WOMEN.iter().chain(&MEN).collect();

    draw(&everyone, rng)
}

fn introduced(rng: &mut Rng) -> Draft {
    let [answer, others @ ..] = members::<4>(rng);
    let card = |member: &Member| picture_card(plain(member.who), member.english);

    hear(
        "Dengarkan. Siapa yang dikenalkan?",
        &format!("This is my {}.", answer.english),
        format!("Artinya {}.", answer.meaning),
        choose(card(answer), others.map(card), rng),
    )
}

fn name_member(rng: &mut Rng) -> Draft {
    let [answer, first, second] = members::<3>(rng);

    say(
        &format!("Ini {}. Apa bahasa Inggrisnya?", answer.meaning),
        Scene::Picture {
            picture: plain(answer.who),
        },
        answer.english,
        [first.english, second.english],
        format!("Dengarkan setiap kartu. Cari yang artinya {}.", answer.meaning),
        rng,
    )
}

fn she_or_he(rng: &mut Rng) -> Draft {
    let is_she = rng.bool();
    let picked = |belongs: bool| {
        move |member: &Member| Picked {
            picture: plain(member.who),
            word: member.english.into(),
            belongs,
        }
    };
    let pictures = WOMEN
        .iter()
        .map(picked(is_she))
        .chain(MEN.iter().map(picked(!is_she)))
        .collect();
    let (listen, hint) = if is_she {
        (
            "She is in my family.",
            "Artinya dia keluargaku. Kata pertamanya khusus untuk perempuan.",
        )
    } else {
        (
            "He is in my family.",
            "Artinya dia keluargaku. Kata pertamanya khusus untuk laki-laki.",
        )
    };

    hear(
        "Dengarkan. Kumpulkan semua orang yang cocok.",
        listen,
        hint.into(),
        gather(pictures, rng),
    )
}

/// The wrong sentences are about a man when the picture shows a woman, or about someone else's age.
fn introduce(rng: &mut Rng) -> Draft {
    let index = rng.usize(..WOMEN.len());
    let other = (index + rng.usize(1..WOMEN.len())) % WOMEN.len();
    let (same, opposite) = if rng.bool() {
        (&WOMEN, &MEN)
    } else {
        (&MEN, &WOMEN)
    };
    let answer = &same[index];

    say(
        "Lihat gambarnya. Kalimat mana yang cocok?",
        Scene::Picture {
            picture: plain(answer.who),
        },
        answer.introduction,
        [opposite[index].introduction, same[other].introduction],
        format!("Cari yang artinya {}.", answer.introduced),
        rng,
    )
}

fn name(who: Thing) -> &'static str {
    WOMEN
        .iter()
        .chain(&MEN)
        .find(|member| member.who == who)
        .map_or("baby", |member| member.english)
}
