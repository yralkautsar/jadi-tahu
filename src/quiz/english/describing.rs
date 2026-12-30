use fastrand::Rng;

use super::{
    Draft, Unfinished, Word, arrange, choose, draw, finish, gather, hear, meet, picture_card, plain, say,
    word_card,
};
use crate::quiz::question::{Interaction, Picked, Scene, Thing};

/// Two sentences that fit one animal and none of the others in this list.
const DESCRIPTIONS: [(Thing, &str, &str); 13] = [
    (
        Thing::Elephant,
        "It is big. It has a long trunk.",
        "besar dan punya belalai panjang",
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
        "It is very big. It lives in the sea.",
        "besar sekali dan tinggal di laut",
    ),
    (
        Thing::Owl,
        "It has big eyes. It can fly.",
        "punya mata besar dan bisa terbang",
    ),
    (
        Thing::Turtle,
        "It can swim. It has a hard shell.",
        "bisa berenang dan punya tempurung keras",
    ),
    (
        Thing::Octopus,
        "It has no legs. It has eight arms.",
        "tidak punya kaki, tetapi punya 8 lengan",
    ),
    (
        Thing::Penguin,
        "It has wings. It cannot fly.",
        "punya sayap, tetapi tidak bisa terbang",
    ),
    (
        Thing::Butterfly,
        "It is small. It has colorful wings.",
        "kecil dan sayapnya berwarna-warni",
    ),
    (
        Thing::Cow,
        "It is big. It gives us milk.",
        "besar dan memberi kita susu",
    ),
    (
        Thing::Duck,
        "It can swim. It has a flat beak.",
        "bisa berenang dan paruhnya pipih",
    ),
    (
        Thing::Bat,
        "It has wings. It sleeps upside down.",
        "punya sayap dan tidur terbalik",
    ),
];
/// The descriptions at the front of the list leave no doubt next to each other's pictures.
const CLEAR: usize = 8;

struct Trait {
    english: &'static str,
    meaning: &'static str,
    yes: &'static [Thing],
    no: &'static [Thing],
}

const TRAITS: [Trait; 5] = [
    Trait {
        english: "It has wings, and it can fly.",
        meaning: "punya sayap dan bisa terbang",
        yes: &[Thing::Bird, Thing::Butterfly, Thing::Owl, Thing::Bat],
        no: &[Thing::Penguin, Thing::Elephant, Thing::Giraffe, Thing::Octopus],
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
    Trait {
        english: "It has a beak.",
        meaning: "punya paruh",
        yes: &[Thing::Bird, Thing::Owl, Thing::Penguin, Thing::Duck],
        no: &[
            Thing::Cat,
            Thing::Rabbit,
            Thing::Elephant,
            Thing::Butterfly,
            Thing::Bat,
        ],
    },
    Trait {
        english: "It has no legs.",
        meaning: "tidak punya kaki",
        yes: &[Thing::Whale, Thing::Fish, Thing::Octopus],
        no: &[
            Thing::Bird,
            Thing::Elephant,
            Thing::Giraffe,
            Thing::Zebra,
            Thing::Penguin,
        ],
    },
];

/// The answer, three animals that fit only half of it, and the meaning.
const TWISTS: [(Thing, [Thing; 3], &str, &str); 7] = [
    (
        Thing::Penguin,
        [Thing::Owl, Thing::Bat, Thing::Butterfly],
        "It has wings, but it cannot fly.",
        "punya sayap, tetapi tidak bisa terbang",
    ),
    (
        Thing::Bat,
        [Thing::Bird, Thing::Owl, Thing::Penguin],
        "It can fly, but it is not a bird.",
        "bisa terbang, tetapi bukan burung",
    ),
    (
        Thing::Whale,
        [Thing::Fish, Thing::Elephant, Thing::Owl],
        "It lives in the sea, but it is not a fish.",
        "tinggal di laut, tetapi bukan ikan",
    ),
    (
        Thing::Butterfly,
        [Thing::Bird, Thing::Owl, Thing::Rabbit],
        "It is not a bird. It can fly, and it likes flowers.",
        "bukan burung, bisa terbang, dan suka bunga",
    ),
    (
        Thing::Turtle,
        [Thing::Fish, Thing::Duck, Thing::Whale],
        "It can swim, and it has a shell.",
        "bisa berenang dan punya tempurung",
    ),
    (
        Thing::Rabbit,
        [Thing::Elephant, Thing::Giraffe, Thing::Cat],
        "It has long ears, but it is not big.",
        "punya telinga panjang, tetapi tidak besar",
    ),
    (
        Thing::Zebra,
        [Thing::Giraffe, Thing::Cow, Thing::Elephant],
        "It looks like a horse, but it has stripes.",
        "mirip kuda, tetapi punya garis-garis",
    ),
];

const YES_IS: (&str, &str) = ("Yes, it is.", "No, it is not.");
const YES_CAN: (&str, &str) = ("Yes, it can.", "No, it cannot.");
const YES_DOES: (&str, &str) = ("Yes, it does.", "No, it does not.");

type YesOrNo = (
    Thing,
    &'static str,
    &'static str,
    bool,
    (&'static str, &'static str),
);

const YES_OR_NO: [YesOrNo; 10] = [
    (Thing::Elephant, "Is it small?", "apakah dia kecil", false, YES_IS),
    (Thing::Giraffe, "Is it tall?", "apakah dia tinggi", true, YES_IS),
    (Thing::Whale, "Is it a fish?", "apakah dia ikan", false, YES_IS),
    (
        Thing::Penguin,
        "Can it fly?",
        "apakah dia bisa terbang",
        false,
        YES_CAN,
    ),
    (
        Thing::Owl,
        "Can it fly?",
        "apakah dia bisa terbang",
        true,
        YES_CAN,
    ),
    (
        Thing::Whale,
        "Can it swim?",
        "apakah dia bisa berenang",
        true,
        YES_CAN,
    ),
    (
        Thing::Octopus,
        "Does it have four legs?",
        "apakah dia punya 4 kaki",
        false,
        YES_DOES,
    ),
    (
        Thing::Rabbit,
        "Does it have long ears?",
        "apakah dia punya telinga panjang",
        true,
        YES_DOES,
    ),
    (
        Thing::Zebra,
        "Does it have stripes?",
        "apakah dia punya garis-garis",
        true,
        YES_DOES,
    ),
    (
        Thing::Cow,
        "Does it live in the sea?",
        "apakah dia tinggal di laut",
        false,
        YES_DOES,
    ),
];

const UNFINISHED: [Unfinished; 8] = [
    Unfinished {
        start: "A giraffe has a long",
        end: "neck",
        wrong: ["shell", "wing"],
        meaning: "jerapah punya leher panjang",
    },
    Unfinished {
        start: "An elephant has a long",
        end: "trunk",
        wrong: ["wing", "shell"],
        meaning: "gajah punya belalai panjang",
    },
    Unfinished {
        start: "A turtle has a hard",
        end: "shell",
        wrong: ["wing", "trunk"],
        meaning: "penyu punya tempurung keras",
    },
    Unfinished {
        start: "A bird has two",
        end: "wings",
        wrong: ["trunks", "shells"],
        meaning: "burung punya 2 sayap",
    },
    Unfinished {
        start: "An octopus has eight",
        end: "arms",
        wrong: ["wings", "trunks"],
        meaning: "gurita punya 8 lengan",
    },
    Unfinished {
        start: "A rabbit has long",
        end: "ears",
        wrong: ["wings", "shells"],
        meaning: "kelinci punya telinga panjang",
    },
    Unfinished {
        start: "A whale lives in the",
        end: "sea",
        wrong: ["tree", "house"],
        meaning: "paus tinggal di laut",
    },
    Unfinished {
        start: "A penguin has wings, but it cannot",
        end: "fly",
        wrong: ["swim", "eat"],
        meaning: "penguin punya sayap, tetapi tidak bisa terbang",
    },
];

const SENTENCES: [(Thing, &str, &str); 7] = [
    (Thing::Giraffe, "It has a long neck.", "dia punya leher panjang"),
    (Thing::Whale, "It lives in the sea.", "dia tinggal di laut"),
    (
        Thing::Elephant,
        "The elephant is very big.",
        "gajah itu besar sekali",
    ),
    (
        Thing::Rabbit,
        "The rabbit has long ears.",
        "kelinci itu punya telinga panjang",
    ),
    (
        Thing::Penguin,
        "The penguin cannot fly.",
        "penguin itu tidak bisa terbang",
    ),
    (
        Thing::Turtle,
        "The turtle has a hard shell.",
        "penyu itu punya tempurung keras",
    ),
    (
        Thing::Owl,
        "The owl has big eyes.",
        "burung hantu itu punya mata besar",
    ),
];

const RIDDLES: [(&str, &str, [&str; 2], &str); 7] = [
    (
        "I am big and gray. I have a long trunk. What am I?",
        "an elephant",
        ["a rabbit", "a whale"],
        "besar, abu-abu, dan punya belalai panjang",
    ),
    (
        "I am tall. I have a long neck. I eat leaves. What am I?",
        "a giraffe",
        ["a zebra", "a turtle"],
        "tinggi, punya leher panjang, dan makan daun",
    ),
    (
        "I have four legs. I have stripes. I eat grass. What am I?",
        "a zebra",
        ["an elephant", "a rabbit"],
        "punya 4 kaki, bergaris-garis, dan makan rumput",
    ),
    (
        "I can swim. I am slow on land. I have a hard shell. What am I?",
        "a turtle",
        ["a whale", "an octopus"],
        "bisa berenang, lambat di darat, dan punya tempurung",
    ),
    (
        "I live in the sea. I have eight arms. What am I?",
        "an octopus",
        ["a whale", "a turtle"],
        "tinggal di laut dan punya 8 lengan",
    ),
    (
        "I sleep in the day. I fly at night. I have big eyes. What am I?",
        "an owl",
        ["a giraffe", "a rabbit"],
        "tidur di siang hari, terbang di malam hari, dan bermata besar",
    ),
    (
        "I am small. I can jump. I have long ears. What am I?",
        "a rabbit",
        ["an owl", "an elephant"],
        "kecil, bisa melompat, dan punya telinga panjang",
    ),
];

const COMPARISONS: [(Thing, [Thing; 3], &str, &str); 5] = [
    (
        Thing::Cow,
        [Thing::Rabbit, Thing::Butterfly, Thing::Duck],
        "It is bigger than a dog.",
        "lebih besar dari anjing",
    ),
    (
        Thing::Butterfly,
        [Thing::Cow, Thing::Elephant, Thing::Giraffe],
        "It is smaller than a cat.",
        "lebih kecil dari kucing",
    ),
    (
        Thing::Giraffe,
        [Thing::Dog, Thing::Cow, Thing::Rabbit],
        "It is taller than an elephant.",
        "lebih tinggi dari gajah",
    ),
    (
        Thing::Whale,
        [Thing::Cow, Thing::Zebra, Thing::Dog],
        "It is bigger than an elephant.",
        "lebih besar dari gajah",
    ),
    (
        Thing::Elephant,
        [Thing::Dog, Thing::Rabbit, Thing::Duck],
        "It is heavier than a cow.",
        "lebih berat dari sapi",
    ),
];

pub fn words(level: i16) -> Vec<Word> {
    match level {
        1 => vec![
            meet("It has a trunk.", "Dia punya belalai.", Thing::Elephant),
            meet("It has a long neck.", "Dia punya leher panjang.", Thing::Giraffe),
            meet("It has stripes.", "Dia punya garis-garis.", Thing::Zebra),
            meet("It has a shell.", "Dia punya tempurung.", Thing::Turtle),
            meet("It has wings.", "Dia punya sayap.", Thing::Bird),
            meet("It has a beak.", "Dia punya paruh.", Thing::Duck),
        ],
        2 => vec![
            meet("It cannot fly.", "Dia tidak bisa terbang.", Thing::Penguin),
            meet("It is not a bird.", "Dia bukan burung.", Thing::Bat),
            meet("It is not a fish.", "Dia bukan ikan.", Thing::Whale),
            meet("It can swim.", "Dia bisa berenang.", Thing::Turtle),
            meet("It has eight arms.", "Dia punya 8 lengan.", Thing::Octopus),
            meet("Is it tall?", "Apakah dia tinggi?", Thing::Giraffe),
        ],
        _ => vec![
            meet("bigger than a dog", "lebih besar dari anjing", Thing::Cow),
            meet("smaller than a cat", "lebih kecil dari kucing", Thing::Butterfly),
            meet(
                "taller than an elephant",
                "lebih tinggi dari gajah",
                Thing::Giraffe,
            ),
            meet("heavier than a cow", "lebih berat dari sapi", Thing::Elephant),
            meet("It can jump.", "Dia bisa melompat.", Thing::Rabbit),
            meet("What am I?", "Hewan apakah aku?", Thing::Owl),
        ],
    }
}

pub fn generate(level: i16, variant: usize, rng: &mut Rng) -> Draft {
    match (level, variant) {
        (1, 0) => describe_and_find(rng),
        (1, 1) => gather_trait(rng),
        (1, _) => match_description(rng),
        (2, 0) => {
            let (answer, others, english, meaning) = TWISTS[rng.usize(..TWISTS.len())];
            find_animal(answer, others, english, meaning, rng)
        }
        (2, 1) => yes_or_no(rng),
        (2, _) => finish(&UNFINISHED, rng),
        (_, 0) => {
            let (thing, sentence, meaning) = SENTENCES[rng.usize(..SENTENCES.len())];
            arrange(
                sentence,
                meaning,
                Scene::Picture {
                    picture: plain(thing),
                },
                rng,
            )
        }
        (_, 1) => riddle(rng),
        (_, _) => {
            let (answer, others, english, meaning) = COMPARISONS[rng.usize(..COMPARISONS.len())];
            find_animal(answer, others, english, meaning, rng)
        }
    }
}

fn describe_and_find(rng: &mut Rng) -> Draft {
    let [(answer, english, meaning), others @ ..] = draw::<_, 4>(&DESCRIPTIONS, rng);

    find_animal(answer, others.map(|(thing, ..)| thing), english, meaning, rng)
}

fn find_animal(answer: Thing, others: [Thing; 3], english: &str, meaning: &str, rng: &mut Rng) -> Draft {
    hear(
        "Dengarkan. Hewan mana yang cocok?",
        english,
        format!("Artinya dia {meaning}."),
        choose(
            picture_card(plain(answer), name(answer)),
            others.map(|thing| picture_card(plain(thing), name(thing))),
            rng,
        ),
    )
}

fn gather_trait(rng: &mut Rng) -> Draft {
    let Trait {
        english,
        meaning,
        yes,
        no,
    } = TRAITS[rng.usize(..TRAITS.len())];
    let picked = |belongs: bool| {
        move |thing: Thing| Picked {
            picture: plain(thing),
            word: name(thing).into(),
            belongs,
        }
    };
    let mut pictures: Vec<Picked> = draw::<_, 3>(yes, rng).map(picked(true)).into();
    pictures.extend(draw::<_, 3>(no, rng).map(picked(false)));

    hear(
        "Dengarkan. Kumpulkan semua hewan yang cocok.",
        english,
        format!("Artinya dia {meaning}. Cari semua yang {meaning}."),
        gather(pictures, rng),
    )
}

fn match_description(rng: &mut Rng) -> Draft {
    let [(answer, english, meaning), others @ ..] = draw::<_, 3>(&DESCRIPTIONS[..CLEAR], rng);

    say(
        "Lihat gambarnya. Kalimat mana yang cocok?",
        Scene::Picture {
            picture: plain(answer),
        },
        english,
        others.map(|(_, english, _)| english),
        format!("Cari yang artinya dia {meaning}."),
        rng,
    )
}

fn yes_or_no(rng: &mut Rng) -> Draft {
    let (thing, question, meaning, is_yes, (yes, no)) = YES_OR_NO[rng.usize(..YES_OR_NO.len())];

    Draft {
        scene: Scene::Picture {
            picture: plain(thing),
        },
        after: Some(if is_yes { yes } else { no }.into()),
        ..hear(
            "Lihat gambarnya, lalu jawab pertanyaannya.",
            question,
            format!("Artinya {meaning}? Lihat gambarnya lagi."),
            Interaction::Choice {
                cards: vec![word_card(yes), word_card(no)],
                correct: usize::from(!is_yes),
            },
        )
    }
}

fn riddle(rng: &mut Rng) -> Draft {
    let (english, answer, wrong, meaning) = RIDDLES[rng.usize(..RIDDLES.len())];

    Draft {
        after: Some(answer.into()),
        ..hear(
            "Dengarkan teka-teki ini. Hewan apakah aku?",
            english,
            format!("Artinya aku {meaning}."),
            choose(word_card(answer), wrong.map(word_card), rng),
        )
    }
}

/// The English name, without an article.
fn name(thing: Thing) -> &'static str {
    match thing {
        Thing::Cat => "cat",
        Thing::Dog => "dog",
        Thing::Fish => "fish",
        Thing::Duck => "duck",
        Thing::Rabbit => "rabbit",
        Thing::Cow => "cow",
        Thing::Bird => "bird",
        Thing::Elephant => "elephant",
        Thing::Giraffe => "giraffe",
        Thing::Zebra => "zebra",
        Thing::Penguin => "penguin",
        Thing::Turtle => "turtle",
        Thing::Butterfly => "butterfly",
        Thing::Owl => "owl",
        Thing::Bat => "bat",
        Thing::Whale => "whale",
        _ => "octopus",
    }
}
