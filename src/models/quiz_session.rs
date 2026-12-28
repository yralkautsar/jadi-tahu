use laravel::model::{BelongsTo, HasMany, model};
use laravel::time::Timestamp;

use crate::models::{Child, QuizQuestion};
use crate::quiz::Topic;

#[model]
pub struct QuizSession {
    pub id: i64,
    pub child_id: i64,
    pub topic: Topic,
    /// The round being played, 1 to 3. Finishing it opens the next one and earns its sticker.
    pub level: i16,
    pub finished_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub child: BelongsTo<Child>,
    #[has_many]
    pub questions: HasMany<QuizQuestion>,
}
