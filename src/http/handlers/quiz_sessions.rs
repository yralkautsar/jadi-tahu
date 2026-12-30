use laravel::db;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::http::handlers::answers::Progress;
use crate::models::{Child, QuizQuestion, QuizSession, User};
use crate::quiz::{self, LEVELS, QUESTIONS_PER_SESSION, Topic};

/// Starts a round, or picks up the one the child left behind. A round opens once the one before it is done.
pub async fn store(
    Authenticated(user): Authenticated<User>,
    Params((child_id, topic, level)): Params<(i64, String, i16)>,
) -> laravel::Result<Redirect> {
    let topic: Topic = topic
        .parse()
        .ok()
        .filter(|topic: &Topic| !topic.is_retired())
        .or_abort(404)?;
    let child = Child::owned_by(&user, child_id).await?;

    if !LEVELS.contains(&level) {
        laravel::abort!(404);
    }

    let session = db::transaction(async |_| {
        // Two quick taps wait here for each other, so the second one finds the first one's round.
        Child::query()
            .filter(Child::id.eq(child.id))
            .lock_for_update()
            .first_or_fail()
            .await?;

        let rounds = QuizSession::query()
            .filter(QuizSession::child_id.eq(child.id) & QuizSession::topic.eq(topic))
            .get()
            .await?;

        let is_open = level == *LEVELS.start()
            || rounds
                .iter()
                .any(|round| round.level == level - 1 && round.finished_at.is_some());

        if !is_open {
            laravel::abort!(403);
        }

        let unfinished = rounds
            .into_iter()
            .find(|round| round.level == level && round.finished_at.is_none());

        if let Some(session) = unfinished {
            return Ok(session);
        }

        let session = create!(QuizSession {
            child: &child,
            topic,
            level
        })
        .await?;
        let content = quiz::next_question(topic, level, &[], &mut fastrand::Rng::new());
        create!(QuizQuestion {
            quiz_session: &session,
            position: 1,
            level,
            content: (content)
        })
        .await?;

        Ok(session)
    })
    .await?;

    Ok(redirect!(show, &session))
}

pub async fn show(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Page> {
    let session = QuizSession::find_or_fail(id).await?;
    let child = Child::owned_by(&user, session.child_id).await?;

    if session.topic.is_retired() {
        laravel::abort!(404);
    }

    let progress = Progress::of(&session).await?;

    let is_replay = QuizSession::query()
        .filter(QuizSession::child_id.eq(child.id) & QuizSession::topic.eq(session.topic))
        .filter(QuizSession::level.eq(session.level) & QuizSession::finished_at.is_not_null())
        .filter(QuizSession::id.lt(session.id))
        .count()
        .await?
        > 0;

    Ok(inertia::render(
        "Play/Quiz",
        props! {
            child,
            id => session.id,
            topic => session.topic.slug(),
            title => session.topic.title(),
            level => session.level,
            lastLevel => *LEVELS.end(),
            isReplay => is_replay,
            total => QUESTIONS_PER_SESSION,
            words => quiz::words(session.topic, session.level),
            progress,
        },
    ))
}
