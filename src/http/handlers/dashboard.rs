use laravel::db;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::Serialize;

use crate::models::{Child, User};
use crate::quiz::{LEVELS, QUESTIONS_PER_SESSION, Topic};

const RECENT_ROUNDS: usize = 8;

#[derive(db::FromRow)]
struct RoundRow {
    id: i64,
    child_id: i64,
    topic: String,
    level: i16,
    finished_at: Option<Timestamp>,
    answered: i64,
    first_try: i64,
    elapsed_ms: i64,
}

#[derive(Serialize)]
struct TopicSummary {
    topic: &'static str,
    title: &'static str,
    finished_rounds: usize,
    answered: i64,
    first_try: i64,
    in_progress: bool,
    retired: bool,
}

#[derive(Serialize)]
struct Round {
    id: i64,
    title: &'static str,
    level: i16,
    finished_at: Option<Timestamp>,
    first_try: i64,
    elapsed_ms: i64,
}

#[derive(Serialize)]
struct ChildReport {
    id: i64,
    name: String,
    topics: Vec<TopicSummary>,
    recent: Vec<Round>,
}

pub async fn show(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let children = Child::query()
        .filter(Child::user_id.eq(user.id))
        .order_by(Child::id)
        .get()
        .await?;

    let user_id = user.id;
    let rows: Vec<RoundRow> = db::query!(
        "SELECT s.id, s.child_id, s.topic, s.level, s.finished_at,
                count(q.answered_at) AS answered,
                count(q.answered_at) FILTER (WHERE q.wrong_attempts = 0) AS first_try,
                coalesce(sum(q.elapsed_ms), 0)::bigint AS elapsed_ms
         FROM quiz_sessions s
         JOIN children c ON c.id = s.child_id
         LEFT JOIN quiz_questions q ON q.quiz_session_id = s.id
         WHERE c.user_id = {user_id}
         GROUP BY s.id
         ORDER BY s.id DESC"
    )
    .select_as()
    .await?;

    let children: Vec<ChildReport> = children.into_iter().map(|child| report(child, &rows)).collect();

    Ok(inertia::render(
        "Parent/Dashboard",
        props! { children, email => &user.email, questionsPerRound => QUESTIONS_PER_SESSION },
    ))
}

fn report(child: Child, rows: &[RoundRow]) -> ChildReport {
    let rows: Vec<&RoundRow> = rows.iter().filter(|row| row.child_id == child.id).collect();

    let topics = Topic::ALL
        .into_iter()
        .map(|topic| {
            let of_topic: Vec<&&RoundRow> = rows.iter().filter(|row| row.topic == topic.slug()).collect();

            TopicSummary {
                topic: topic.slug(),
                title: topic.title(),
                finished_rounds: LEVELS
                    .filter(|level| {
                        of_topic
                            .iter()
                            .any(|row| row.level == *level && row.finished_at.is_some())
                    })
                    .count(),
                answered: of_topic.iter().map(|row| row.answered).sum(),
                first_try: of_topic.iter().map(|row| row.first_try).sum(),
                in_progress: !topic.is_retired() && of_topic.iter().any(|row| row.finished_at.is_none()),
                retired: topic.is_retired(),
            }
        })
        .filter(|summary| !summary.retired || summary.answered > 0)
        .collect();

    let recent = rows
        .iter()
        .filter(|row| row.finished_at.is_some())
        .take(RECENT_ROUNDS)
        .map(|row| Round {
            id: row.id,
            title: row
                .topic
                .parse::<Topic>()
                .map(Topic::title)
                .unwrap_or("Topik lama"),
            level: row.level,
            finished_at: row.finished_at,
            first_try: row.first_try,
            elapsed_ms: row.elapsed_ms,
        })
        .collect();

    ChildReport {
        id: child.id,
        name: child.name,
        topics,
        recent,
    }
}
