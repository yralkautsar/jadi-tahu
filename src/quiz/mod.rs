mod bank;
mod difficulty;
mod english;
mod question;

pub use bank::{TEMPLATES_PER_LEVEL, generate, next_question};
pub use difficulty::next_level;
pub use english::{Word, words};
pub use question::{
    Answer, Card, Cell, Group, Interaction, Item, Paint, Picked, Picture, Question, Scene, Shape, Subject,
    Thing, Token, Topic,
};

pub const QUESTIONS_PER_SESSION: i16 = 6;
pub const LEVELS: std::ops::RangeInclusive<i16> = 1..=3;
