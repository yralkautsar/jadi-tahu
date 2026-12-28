use std::str::FromStr;

use laravel::db;
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash, Serialize, Deserialize, Enum)]
#[serde(rename_all = "kebab-case")]
pub enum Topic {
    Menghitung,
    Membandingkan,
    Menambah,
    Mengurangi,
    BentukPola,
}

impl Topic {
    pub const ALL: [Topic; 5] = [
        Topic::Menghitung,
        Topic::Membandingkan,
        Topic::Menambah,
        Topic::Mengurangi,
        Topic::BentukPola,
    ];

    pub fn slug(self) -> &'static str {
        match self {
            Topic::Menghitung => "menghitung",
            Topic::Membandingkan => "membandingkan",
            Topic::Menambah => "menambah",
            Topic::Mengurangi => "mengurangi",
            Topic::BentukPola => "bentuk-pola",
        }
    }

    pub fn title(self) -> &'static str {
        match self {
            Topic::Menghitung => "Menghitung",
            Topic::Membandingkan => "Membandingkan",
            Topic::Menambah => "Menambah",
            Topic::Mengurangi => "Mengurangi",
            Topic::BentukPola => "Bentuk dan Pola",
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
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize, db::Json)]
pub struct Question {
    pub template: String,
    pub prompt: String,
    pub hint: String,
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
                is_set_below(placed, tokens.len())
                    && tokens
                        .iter()
                        .enumerate()
                        .all(|(index, token)| token.belongs == placed.contains(&index))
            }
            _ => false,
        }
    }
}

fn is_set_below(placed: &[usize], limit: usize) -> bool {
    placed
        .iter()
        .enumerate()
        .all(|(index, value)| *value < limit && !placed[..index].contains(value))
}
