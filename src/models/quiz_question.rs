use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::QuizSession;
use crate::quiz::Question;

#[model]
pub struct QuizQuestion {
    pub id: i64,
    pub quiz_session_id: i64,
    pub position: i16,
    pub level: i16,
    pub content: Question,
    #[default]
    pub wrong_attempts: i32,
    pub elapsed_ms: Option<i32>,
    pub answered_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub quiz_session: BelongsTo<QuizSession>,
}

impl QuizQuestion {
    pub fn is_first_try(&self) -> bool {
        self.answered_at.is_some() && self.wrong_attempts == 0
    }
}
