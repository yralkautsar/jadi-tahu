use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::http::handlers::dashboard;
use crate::http::middleware::lock_parent_area;
use crate::models::{Child, QuizSession, User};
use crate::quiz::{LEVELS, Topic};

/// Asks who is playing, unless there is only one child to pick.
pub async fn index(Authenticated(user): Authenticated<User>, session: Session) -> laravel::Result<Response> {
    let children = Child::query()
        .filter(Child::user_id.eq(user.id))
        .order_by(Child::id)
        .get()
        .await?;

    if children.is_empty() {
        return Ok(redirect!(dashboard::show).into_response());
    }

    lock_parent_area(&session);

    if let [child] = children.as_slice() {
        return Ok(redirect!(show, child).into_response());
    }

    Ok(inertia::render("Play/Children", props! { children }).into_response())
}

#[derive(Serialize)]
#[serde(rename_all = "snake_case")]
enum RoundStatus {
    Locked,
    Open,
    InProgress,
    Done,
}

#[derive(Serialize)]
struct TopicCard {
    topic: &'static str,
    title: &'static str,
    rounds: Vec<RoundStatus>,
}

pub async fn show(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    session: Session,
) -> laravel::Result<Page> {
    let child = Child::owned_by(&user, id).await?;
    let sessions = QuizSession::query()
        .filter(QuizSession::child_id.eq(child.id))
        .get()
        .await?;
    let siblings = Child::query().filter(Child::user_id.eq(user.id)).count().await? > 1;

    lock_parent_area(&session);

    let is_kept = |topic: Topic, level: i16| {
        sessions
            .iter()
            .any(|quiz| quiz.topic == topic && quiz.level == level && quiz.finished_at.is_some())
    };
    // Stickers from retired topics still count in the album.
    let kept_stickers = Topic::ALL
        .into_iter()
        .filter(|topic| topic.is_retired())
        .flat_map(|topic| LEVELS.map(move |level| (topic, level)))
        .filter(|(topic, level)| is_kept(*topic, *level))
        .count();

    let topics: Vec<TopicCard> = Topic::playable()
        .map(|topic| TopicCard {
            topic: topic.slug(),
            title: topic.title(),
            rounds: LEVELS
                .map(|level| round_status(&sessions, topic, level))
                .collect(),
        })
        .collect();

    Ok(inertia::render(
        "Play/Topics",
        props! { child, topics, keptStickers => kept_stickers, siblings },
    ))
}

/// A finished round stays done while the child plays it again.
fn round_status(sessions: &[QuizSession], topic: Topic, level: i16) -> RoundStatus {
    let has = |level: i16, finished: bool| {
        sessions
            .iter()
            .any(|quiz| quiz.topic == topic && quiz.level == level && quiz.finished_at.is_some() == finished)
    };

    if has(level, true) {
        RoundStatus::Done
    } else if has(level, false) {
        RoundStatus::InProgress
    } else if level == *LEVELS.start() || has(level - 1, true) {
        RoundStatus::Open
    } else {
        RoundStatus::Locked
    }
}
