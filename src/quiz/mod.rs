mod bank;
mod difficulty;
mod english;
mod question;

pub use bank::{generate, next_question, templates_per_level};
pub use difficulty::next_level;
pub use english::{Word, words};
pub use question::{
    Answer, Card, Cell, Group, Interaction, Item, Line, Paint, Picked, Picture, Question, Scene, Shape,
    Subject, Thing, Token, Topic,
};

pub const QUESTIONS_PER_SESSION: i16 = 6;
pub const LEVELS: std::ops::RangeInclusive<i16> = 1..=3;
