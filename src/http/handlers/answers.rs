use laravel::db;
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::Serialize;

use crate::models::{Child, QuizQuestion, QuizSession, User};
use crate::quiz::{self, Answer, QUESTIONS_PER_SESSION, Question};

const LONGEST_ANSWER_MS: i32 = 10 * 60 * 1000;

#[laravel::input]
#[validate(authenticated)]
pub struct AnswerForm {
    #[validate(required)]
    question_id: i64,
    choice: Option<usize>,
    #[validate(max_items(20))]
    placed: Option<Vec<usize>>,
    #[validate(min_value(0))]
    elapsed_ms: i64,
}

#[derive(Serialize)]
pub struct CurrentQuestion {
    id: i64,
    content: Question,
}

#[derive(Serialize)]
pub struct Progress {
    answered: usize,
    first_try: usize,
    question: Option<CurrentQuestion>,
}

impl Progress {
    pub async fn of(session: &QuizSession) -> laravel::Result<Progress> {
        let questions = QuizQuestion::query()
            .filter(QuizQuestion::quiz_session_id.eq(session.id))
            .order_by(QuizQuestion::position)
            .get()
            .await?;

        Ok(Progress {
            answered: questions
                .iter()
                .filter(|question| question.answered_at.is_some())
                .count(),
            first_try: questions
                .iter()
                .filter(|question| question.is_first_try())
                .count(),
            question: questions
                .into_iter()
                .find(|question| question.answered_at.is_none())
                .map(|question| CurrentQuestion {
                    id: question.id,
                    content: question.content,
                }),
        })
    }
}

/// Grades an answer. Sending a correct answer twice is harmless, so the page can retry after a lost connection.
pub async fn store(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    Valid(form): Valid<AnswerForm>,
) -> laravel::Result<Json<Progress>> {
    let answer = match (form.choice, form.placed) {
        (Some(choice), None) => Answer::Choice(choice),
        (None, Some(placed)) => Answer::Placed(placed),
        _ => laravel::abort!(422),
    };

    let session = QuizSession::find_or_fail(id).await?;
    Child::owned_by(&user, session.child_id).await?;

    if session.topic.is_retired() {
        laravel::abort!(404);
    }

    let progress = db::transaction(async |_| {
        let mut session = QuizSession::query()
            .filter(QuizSession::id.eq(id))
            .lock_for_update()
            .first_or_fail()
            .await?;

        let mut questions = QuizQuestion::query()
            .filter(QuizQuestion::quiz_session_id.eq(session.id))
            .order_by(QuizQuestion::position)
            .get()
            .await?;

        let question = questions
            .iter_mut()
            .find(|question| question.id == form.question_id)
            .or_abort(404)?;

        if question.answered_at.is_some() {
            return Progress::of(&session).await;
        }

        if !question.content.is_correct(&answer) {
            update!(question { wrong_attempts += 1 }).await?;

            return Progress::of(&session).await;
        }

        let elapsed_ms = i32::try_from(form.elapsed_ms)
            .unwrap_or(LONGEST_ANSWER_MS)
            .min(LONGEST_ANSWER_MS);
        update!(question {
            answered_at: laravel::now(),
            elapsed_ms
        })
        .await?;

        let position = question.position;
        let history: Vec<(i16, bool)> = questions
            .iter()
            .map(|question| (question.level, question.is_first_try()))
            .collect();
        let level = quiz::next_level(session.level, &history);

        if position == QUESTIONS_PER_SESSION {
            update!(session {
                finished_at: laravel::now()
            })
            .await?;
        } else {
            let asked: Vec<Question> = questions.into_iter().map(|question| question.content).collect();
            let content = quiz::next_question(session.topic, level, &asked, &mut fastrand::Rng::new());

            create!(QuizQuestion {
                quiz_session: &session,
                position: position + 1,
                level,
                content: (content),
            })
            .await?;
        }

        Progress::of(&session).await
    })
    .await?;

    Ok(Json(progress))
}
