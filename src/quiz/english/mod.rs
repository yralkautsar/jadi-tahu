//! The questions of Bahasa Inggris. The child listens first, and the English text stays on screen as support.
//! Each topic has its own file with the sentences it uses.

mod describing;
mod family;
mod greetings;
mod introductions;
mod shapes;

use fastrand::Rng;

use super::question::{Card, Interaction, Line, Picked, Picture, Scene, Thing, Topic};

/// Something the child meets before the first question of a round: the picture, how it sounds, what it means.
#[derive(Clone, Debug, PartialEq, serde::Serialize)]
pub struct Word {
    pub english: String,
    pub meaning: String,
    pub face: Card,
}

/// A question before it gets its template name.
pub(super) struct Draft {
    pub prompt: String,
    pub hint: String,
    pub listen: Option<String>,
    pub after: Option<String>,
    pub scene: Scene,
    pub interaction: Interaction,
}

/// The words a round is about. Mathematics has none, and neither do retired topics.
pub fn words(topic: Topic, level: i16) -> Vec<Word> {
    match topic {
        Topic::Describing => describing::words(level),
        Topic::Introductions => introductions::words(level),
        Topic::Greetings => greetings::words(level),
        Topic::Shapes => shapes::words(level),
        Topic::Family => family::words(level),
        _ => Vec::new(),
    }
}

pub(super) fn generate(topic: Topic, level: i16, variant: usize, rng: &mut Rng) -> Draft {
    match topic {
        Topic::Introductions => introductions::generate(level, variant, rng),
        Topic::Greetings => greetings::generate(level, variant, rng),
        Topic::Shapes => shapes::generate(level, variant, rng),
        Topic::Family => family::generate(level, variant, rng),
        _ => describing::generate(level, variant, rng),
    }
}

/// A question that starts with something to hear.
fn hear(prompt: &str, listen: &str, hint: String, interaction: Interaction) -> Draft {
    Draft {
        prompt: prompt.into(),
        hint,
        listen: Some(listen.into()),
        after: None,
        scene: Scene::None,
        interaction,
    }
}

/// The child reads or hears English cards and picks the one that belongs. The right one is read again at the end.
fn say(prompt: &str, scene: Scene, answer: &str, wrong: [&str; 2], hint: String, rng: &mut Rng) -> Draft {
    Draft {
        prompt: prompt.into(),
        hint,
        listen: None,
        after: Some(answer.into()),
        scene,
        interaction: choose(word_card(answer), wrong.map(word_card), rng),
    }
}

/// Hear a sentence, then build it word by word.
fn arrange(sentence: &str, meaning: &str, scene: Scene, rng: &mut Rng) -> Draft {
    let ordered: Vec<String> = sentence.split(' ').map(str::to_string).collect();
    let mut words = ordered.clone();

    while words == ordered {
        rng.shuffle(&mut words);
    }

    let mark = if sentence.ends_with('?') { '?' } else { '.' };

    Draft {
        scene,
        ..hear(
            "Dengarkan. Susun kata-katanya jadi kalimat.",
            sentence,
            format!("Artinya {meaning}{mark} Dengarkan lagi, lalu cari kata pertamanya."),
            Interaction::Arrange {
                words,
                sentence: sentence.into(),
            },
        )
    }
}

/// A sentence that stops before its last word.
struct Unfinished {
    start: &'static str,
    end: &'static str,
    wrong: [&'static str; 2],
    meaning: &'static str,
}

fn finish(sentences: &[Unfinished], rng: &mut Rng) -> Draft {
    let Unfinished {
        start,
        end,
        wrong,
        meaning,
    } = &sentences[rng.usize(..sentences.len())];

    Draft {
        after: Some(format!("{start} {end}.")),
        ..hear(
            "Dengarkan. Kata apa yang hilang di akhir?",
            &format!("{start} ..."),
            format!("Artinya {meaning}."),
            choose(word_card(end), wrong.map(word_card), rng),
        )
    }
}

/// An English phrase with its Indonesian meaning and a clue about when it is used.
type Phrase = (&'static str, &'static str, &'static str);

fn find_meaning(phrases: &[Phrase], rng: &mut Rng) -> Draft {
    let [(english, meaning, clue), others @ ..] = draw::<_, 3>(phrases, rng);
    let card = |text: &str| Card::Meaning { text: text.into() };

    hear(
        "Dengarkan. Apa artinya?",
        english,
        clue.into(),
        choose(card(meaning), others.map(|(_, meaning, _)| card(meaning)), rng),
    )
}

/// Speech bubbles with one empty line. `None` marks the line to find.
struct Talk {
    lines: &'static [(Thing, Option<&'static str>)],
    answer: &'static str,
    wrong: [&'static str; 2],
    hint: &'static str,
}

fn talk(prompt: &str, talks: &[Talk], rng: &mut Rng) -> Draft {
    let Talk {
        lines,
        answer,
        wrong,
        hint,
    } = &talks[rng.usize(..talks.len())];
    let lines = lines
        .iter()
        .map(|(who, text)| Line {
            who: *who,
            text: text.map(str::to_string),
        })
        .collect();

    say(prompt, Scene::Talk { lines }, answer, *wrong, (*hint).into(), rng)
}

/// What a story can be asked about: a number, or one of the things or people in it.
enum Asked {
    Number(usize),
    Pictures(Picture, &'static [Picture]),
}

struct Story {
    text: &'static str,
    questions: &'static [(&'static str, Asked, &'static str)],
}

fn story(stories: &[Story], rng: &mut Rng) -> Draft {
    let Story { text, questions } = &stories[rng.usize(..stories.len())];
    let (prompt, asked, hint) = &questions[rng.usize(..questions.len())];
    let interaction = match asked {
        Asked::Number(answer) => number_cards(*answer, rng),
        Asked::Pictures(answer, others) => {
            let card = |picture: &Picture| picture_card(*picture, "");

            choose(card(answer), others.iter().map(card), rng)
        }
    };

    hear(&format!("Dengarkan. {prompt}"), text, (*hint).into(), interaction)
}

/// The answer between two neighbours, at a random place in the row.
fn number_cards(answer: usize, rng: &mut Rng) -> Interaction {
    let correct = rng.usize(..3).min(answer - 1);

    Interaction::Choice {
        cards: (0..3)
            .map(|index| Card::Number {
                value: answer + index - correct,
            })
            .collect(),
        correct,
    }
}

/// `N` different things from the pool, in random order.
fn draw<T: Copy, const N: usize>(pool: &[T], rng: &mut Rng) -> [T; N] {
    let mut order: Vec<usize> = (0..pool.len()).collect();
    rng.shuffle(&mut order);

    std::array::from_fn(|index| pool[order[index]])
}

fn choose(answer: Card, others: impl IntoIterator<Item = Card>, rng: &mut Rng) -> Interaction {
    let mut cards: Vec<Card> = others.into_iter().collect();
    rng.shuffle(&mut cards);
    let correct = rng.usize(..=cards.len());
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

const fn plain(thing: Thing) -> Picture {
    Picture {
        thing,
        paint: None,
        small: false,
        with: None,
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

fn meet(english: &str, meaning: &str, thing: Thing) -> Word {
    meet_picture(english, meaning, plain(thing))
}

fn meet_picture(english: &str, meaning: &str, picture: Picture) -> Word {
    Word {
        english: english.into(),
        meaning: meaning.into(),
        face: picture_card(picture, ""),
    }
}
