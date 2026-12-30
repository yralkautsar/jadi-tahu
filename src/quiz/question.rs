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
    Describing,
    Introductions,
    Greetings,
    Shapes,
    Family,
}

impl Topic {
    /// Every topic a saved round can belong to, retired ones included.
    pub const ALL: [Topic; 14] = [
        Topic::Menghitung,
        Topic::Membandingkan,
        Topic::Menambah,
        Topic::Mengurangi,
        Topic::BentukPola,
        Topic::Animals,
        Topic::Colors,
        Topic::Numbers,
        Topic::DescribingAnimals,
        Topic::Describing,
        Topic::Introductions,
        Topic::Greetings,
        Topic::Shapes,
        Topic::Family,
    ];

    /// The topics a child can play now.
    pub fn playable() -> impl Iterator<Item = Topic> {
        Topic::ALL.into_iter().filter(|topic| !topic.is_retired())
    }

    /// Too easy for the child they were made for. Their stickers and results stay, but nothing new is asked.
    pub fn is_retired(self) -> bool {
        matches!(
            self,
            Topic::Animals | Topic::Colors | Topic::Numbers | Topic::DescribingAnimals
        )
    }

    pub fn subject(self) -> Subject {
        match self {
            Topic::Menghitung
            | Topic::Membandingkan
            | Topic::Menambah
            | Topic::Mengurangi
            | Topic::BentukPola => Subject::Matematika,
            _ => Subject::BahasaInggris,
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
            Topic::Describing => "describing",
            Topic::Introductions => "introductions",
            Topic::Greetings => "greetings",
            Topic::Shapes => "shapes",
            Topic::Family => "family",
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
            // Its successor has the same name.
            Topic::DescribingAnimals => "Describing Animals (lama)",
            Topic::Describing => "Describing Animals",
            Topic::Introductions => "Introductions",
            Topic::Greetings => "Greetings",
            Topic::Shapes => "Shapes",
            Topic::Family => "Family",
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
    Bintang,
    Oval,
}

impl Shape {
    pub fn sides(self) -> usize {
        match self {
            Shape::Lingkaran | Shape::Oval => 0,
            Shape::Segitiga => 3,
            Shape::Persegi | Shape::PersegiPanjang => 4,
            Shape::SegiLima => 5,
            Shape::Bintang => 10,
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
    Rani,
    Budi,
    Sari,
    Dimas,
    Mother,
    Father,
    Sister,
    Brother,
    Baby,
    Grandmother,
    Grandfather,
    Aunt,
    Uncle,
    Morning,
    Afternoon,
    Evening,
    Night,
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
    /// Something shown beside the person, like the animal they talk about.
    #[serde(default)]
    pub with: Option<Thing>,
}

/// One speech bubble. Without text it is the line the child has to find.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Line {
    pub who: Thing,
    pub text: Option<String>,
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
        #[serde(default)]
        color: Option<usize>,
    },
    Object {
        name: String,
    },
    Picture {
        picture: Picture,
    },
    Talk {
        lines: Vec<Line>,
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
        #[serde(default)]
        small: bool,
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
    /// What an English text means, in Indonesian. It is read aloud as well.
    Meaning {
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
    /// Put the words in the order of `sentence`.
    Arrange {
        words: Vec<String>,
        sentence: String,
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
    /// English text read aloud once the question is solved, when that is not `listen`.
    #[serde(default)]
    pub after: Option<String>,
    pub scene: Scene,
    pub interaction: Interaction,
}

#[derive(Clone, Debug, PartialEq)]
pub enum Answer {
    Choice(usize),
    /// Positions of everything the child moved, in that order.
    Placed(Vec<usize>),
}

impl Question {
    /// Every English text this question can say aloud.
    pub fn english(&self) -> Vec<String> {
        let mut texts: Vec<String> = self.listen.iter().chain(&self.after).cloned().collect();

        if let Scene::Talk { lines } = &self.scene {
            texts.extend(lines.iter().filter_map(|line| line.text.clone()));
        }

        match &self.interaction {
            Interaction::Choice { cards, .. } => texts.extend(cards.iter().filter_map(|card| match card {
                Card::Word { text } => Some(text.clone()),
                _ => None,
            })),
            Interaction::Gather { pictures, .. } => {
                texts.extend(pictures.iter().map(|picture| picture.word.clone()));
            }
            Interaction::Arrange { words, sentence } => {
                texts.extend(words.iter().map(|word| spoken_word(word)));
                texts.push(sentence.clone());
            }
            _ => {}
        }

        texts
    }

    /// Every Indonesian text this question can say aloud.
    pub fn indonesian(&self) -> Vec<String> {
        let mut texts = vec![self.prompt.clone(), self.hint.clone()];

        if let Interaction::Choice { cards, .. } = &self.interaction {
            texts.extend(cards.iter().filter_map(|card| match card {
                Card::Meaning { text } => Some(text.clone()),
                _ => None,
            }));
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
            // Two equal words may trade places, so the sentence decides.
            (Interaction::Arrange { words, sentence }, Answer::Placed(placed)) => {
                is_set_below(placed, words.len())
                    && placed
                        .iter()
                        .map(|index| words[*index].as_str())
                        .eq(sentence.split(' '))
            }
            _ => false,
        }
    }
}

/// A word on its own is said without the punctuation of its sentence.
// The same as `spokenWord` in resources/js/lib/spoken.ts.
fn spoken_word(word: &str) -> String {
    word.trim_end_matches(['.', ',', '!', '?']).to_string()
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
