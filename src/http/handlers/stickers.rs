use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::models::{Child, QuizSession, User};
use crate::quiz::{LEVELS, Topic};

#[derive(Serialize)]
struct Slot {
    topic: &'static str,
    title: &'static str,
    level: i16,
    earned: bool,
    retired: bool,
}

/// Tells which rounds are finished. Of a retired topic only the earned stickers are left.
/// The page itself knows the animal, the picture and the fact of each round.
pub async fn index(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Page> {
    let child = Child::owned_by(&user, id).await?;
    let finished = QuizSession::query()
        .filter(QuizSession::child_id.eq(child.id) & QuizSession::finished_at.is_not_null())
        .get()
        .await?;

    let slots: Vec<Slot> = Topic::ALL
        .into_iter()
        .flat_map(|topic| LEVELS.map(move |level| (topic, level)))
        .map(|(topic, level)| Slot {
            topic: topic.slug(),
            title: topic.title(),
            level,
            earned: finished
                .iter()
                .any(|quiz| quiz.topic == topic && quiz.level == level),
            retired: topic.is_retired(),
        })
        .filter(|slot| slot.earned || !slot.retired)
        .collect();

    Ok(inertia::render("Play/Stickers", props! { child, slots }))
}
