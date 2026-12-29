use std::str::FromStr;

use laravel::db;
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Subject {
    Matematika,
    BahasaInggris,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash, Serialize, Deserialize, Enum)]
#[serde(rename_all = "kebab-case")]
pub enum Topic {
    Menghitung,
    Membandingkan,
    Menambah,
    Mengurangi,
    BentukPola,
    Animals,
    Colors,
    Numbers,
    DescribingAnimals,
}

impl Topic {
    pub const ALL: [Topic; 9] = [
        Topic::Menghitung,
        Topic::Membandingkan,
        Topic::Menambah,
        Topic::Mengurangi,
        Topic::BentukPola,
        Topic::Animals,
        Topic::Colors,
        Topic::Numbers,
        Topic::DescribingAnimals,
    ];

    pub fn subject(self) -> Subject {
        match self {
            Topic::Menghitung
            | Topic::Membandingkan
            | Topic::Menambah
            | Topic::Mengurangi
            | Topic::BentukPola => Subject::Matematika,
            Topic::Animals | Topic::Colors | Topic::Numbers | Topic::DescribingAnimals => {
                Subject::BahasaInggris
            }
        }
    }

    pub fn slug(self) -> &'static str {
        match self {
            Topic::Menghitung => "menghitung",
            Topic::Membandingkan => "membandingkan",
            Topic::Menambah => "menambah",
            Topic::Mengurangi => "mengurangi",
            Topic::BentukPola => "bentuk-pola",
            Topic::Animals => "animals",
            Topic::Colors => "colors",
            Topic::Numbers => "numbers",
            Topic::DescribingAnimals => "describing-animals",
        }
    }

    pub fn title(self) -> &'static str {
        match self {
            Topic::Menghitung => "Menghitung",
            Topic::Membandingkan => "Membandingkan",
            Topic::Menambah => "Menambah",
            Topic::Mengurangi => "Mengurangi",
            Topic::BentukPola => "Bentuk dan Pola",
            Topic::Animals => "Animals",
            Topic::Colors => "Colors",
            Topic::Numbers => "Numbers",
            Topic::DescribingAnimals => "Describing Animals",
        }
    }
}

impl FromStr for Topic {
    type Err = ();

    fn from_str(slug: &str) -> Result<Self, ()> {
        Topic::ALL
            .into_iter()
            .find(|topic| topic.slug() == slug)
            .ok_or(())
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Item {
    Apel,
    Jeruk,
    Telur,
    Donat,
    Ikan,
    Bebek,
    Kucing,
    Kapibara,
    Balon,
    Bola,
    BolaBiru,
    Wortel,
    Kelereng,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Shape {
    Lingkaran,
    Segitiga,
    Persegi,
    PersegiPanjang,
    SegiLima,
}

impl Shape {
    pub fn sides(self) -> usize {
        match self {
            Shape::Lingkaran => 0,
            Shape::Segitiga => 3,
            Shape::Persegi | Shape::PersegiPanjang => 4,
            Shape::SegiLima => 5,
        }
    }
}

/// Everything the English questions can show.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Thing {
    Cat,
    Dog,
    Fish,
    Duck,
    Rabbit,
    Cow,
    Bird,
    Elephant,
    Giraffe,
    Zebra,
    Penguin,
    Turtle,
    Butterfly,
    Owl,
    Bat,
    Whale,
    Octopus,
    Capybara,
    Paint,
    Balloon,
    Ball,
    Car,
    Hat,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Paint {
    Red,
    Blue,
    Yellow,
    Green,
    Orange,
    Purple,
    Pink,
    Brown,
    Black,
    White,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct Picture {
    pub thing: Thing,
    pub paint: Option<Paint>,
    pub small: bool,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Group {
    pub item: Item,
    pub count: usize,
    pub label: Option<String>,
    /// How many of `count` are on their way out, like balloons that fly off.
    pub leaving: usize,
    /// Drawn in a closed box of ten.
    pub boxed: bool,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Cell {
    Shape { shape: Shape, color: usize },
    Number { value: usize },
    Blank,
}

/// What the child looks at before answering.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Scene {
    None,
    Groups {
        groups: Vec<Group>,
    },
    /// Rows lined up one to one, so the difference sticks out.
    Rows {
        groups: Vec<Group>,
    },
    /// Pictures or numbers in order, with one box left blank.
    // Questions saved under the old name still have to load.
    #[serde(alias = "train")]
    Sequence {
        cells: Vec<Cell>,
    },
    Shape {
        shape: Shape,
    },
    Object {
        name: String,
    },
    Picture {
        picture: Picture,
    },
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Card {
    Number {
        value: usize,
    },
    Items {
        item: Item,
        count: usize,
        label: String,
        large: bool,
    },
    Pair {
        item: Item,
        left: usize,
        right: usize,
    },
    Shape {
        shape: Shape,
        color: usize,
        label: Option<String>,
    },
    /// `word` is its English name, shown once the child has found it.
    Picture {
        picture: Picture,
        word: String,
    },
    /// English text the child can listen to before choosing it.
    Word {
        text: String,
    },
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Picked {
    pub picture: Picture,
    pub word: String,
    pub belongs: bool,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Token {
    pub shape: Shape,
    pub color: usize,
    pub size: usize,
    pub turn: i32,
    pub belongs: bool,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Interaction {
    Choice {
        cards: Vec<Card>,
        correct: usize,
    },
    /// Move items from the tray until the container holds `target`, counting the `have` already inside.
    Fill {
        item: Item,
        have: usize,
        supply: usize,
        target: usize,
        from: String,
        into: String,
    },
    Sort {
        tokens: Vec<Token>,
        into: String,
    },
    /// Move every picture that fits what was heard.
    Gather {
        pictures: Vec<Picked>,
        into: String,
    },
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize, db::Json)]
pub struct Question {
    pub template: String,
    pub prompt: String,
    pub hint: String,
    /// English text read aloud after the prompt.
    // Questions saved before Bahasa Inggris do not have it.
    #[serde(default)]
    pub listen: Option<String>,
    pub scene: Scene,
    pub interaction: Interaction,
}

#[derive(Clone, Debug, PartialEq)]
pub enum Answer {
    Choice(usize),
    /// Positions in the tray of everything the child moved.
    Placed(Vec<usize>),
}

impl Question {
    /// Every English text this question can say aloud.
    pub fn english(&self) -> Vec<String> {
        let mut texts: Vec<String> = self.listen.iter().cloned().collect();

        match &self.interaction {
            Interaction::Choice { cards, .. } => texts.extend(cards.iter().filter_map(|card| match card {
                Card::Word { text } => Some(text.clone()),
                _ => None,
            })),
            Interaction::Gather { pictures, .. } => {
                texts.extend(pictures.iter().map(|picture| picture.word.clone()));
            }
            _ => {}
        }

        texts
    }

    pub fn is_correct(&self, answer: &Answer) -> bool {
        match (&self.interaction, answer) {
            (Interaction::Choice { correct, .. }, Answer::Choice(choice)) => choice == correct,
            (
                Interaction::Fill {
                    have, supply, target, ..
                },
                Answer::Placed(placed),
            ) => is_set_below(placed, *supply) && have + placed.len() == *target,
            (Interaction::Sort { tokens, .. }, Answer::Placed(placed)) => {
                is_exactly(placed, tokens.iter().map(|token| token.belongs))
            }
            (Interaction::Gather { pictures, .. }, Answer::Placed(placed)) => {
                is_exactly(placed, pictures.iter().map(|picture| picture.belongs))
            }
            _ => false,
        }
    }
}

/// The child moved everything that belongs and nothing else.
fn is_exactly(placed: &[usize], belongs: impl ExactSizeIterator<Item = bool>) -> bool {
    is_set_below(placed, belongs.len())
        && belongs
            .enumerate()
            .all(|(index, belongs)| belongs == placed.contains(&index))
}

fn is_set_below(placed: &[usize], limit: usize) -> bool {
    placed
        .iter()
        .enumerate()
        .all(|(index, value)| *value < limit && !placed[..index].contains(value))
}
