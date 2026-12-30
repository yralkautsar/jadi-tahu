use app::models::{Child, QuizQuestion, QuizSession, User};
use app::quiz::{Interaction, Question, Topic};
use laravel::model::create;
use laravel::testing::prelude::*;
use serde_json::Value;

async fn family() -> laravel::Result<(User, Child)> {
    let user = User::factory().create().await?;
    let child = create!(Child {
        user: &user,
        name: "Rani"
    })
    .await?;

    Ok((user, child))
}

async fn current(session_id: i64) -> laravel::Result<QuizQuestion> {
    QuizQuestion::query()
        .filter(QuizQuestion::quiz_session_id.eq(session_id) & QuizQuestion::answered_at.is_null())
        .first_or_fail()
        .await
}

fn right(question: &Question) -> Value {
    match &question.interaction {
        Interaction::Choice { correct, .. } => json!({ "choice": correct }),
        Interaction::Fill { have, target, .. } => json!({ "placed": (0..target - have).collect::<Vec<_>>() }),
        Interaction::Sort { tokens, .. } => {
            json!({ "placed": (0..tokens.len()).filter(|index| tokens[*index].belongs).collect::<Vec<_>>() })
        }
        Interaction::Gather { pictures, .. } => {
            json!({ "placed": (0..pictures.len()).filter(|index| pictures[*index].belongs).collect::<Vec<_>>() })
        }
        Interaction::Arrange { words, sentence } => {
            let mut left: Vec<usize> = (0..words.len()).collect();
            let placed: Vec<usize> = sentence
                .split(' ')
                .map(|word| left.remove(left.iter().position(|index| words[*index] == word).unwrap()))
                .collect();
            json!({ "placed": placed })
        }
    }
}

fn wrong(question: &Question) -> Value {
    match &question.interaction {
        Interaction::Choice { correct, cards } => json!({ "choice": (correct + 1) % cards.len() }),
        _ => json!({ "placed": [] }),
    }
}

async fn send(app: &Application, user: &User, session_id: i64, id: i64, mut body: Value) -> Value {
    body["question_id"] = json!(id);
    body["elapsed_ms"] = json!(4000);

    app.post(format!("/kuis/{session_id}/jawaban"))
        .acting_as(user)
        .json(body)
        .await
        .assert_ok()
        .json()
}

async fn start(
    app: &Application,
    user: &User,
    child: &Child,
    topic: &str,
    level: i16,
) -> laravel::Result<QuizSession> {
    app.post(format!("/main/{}/{topic}/{level}", child.id))
        .acting_as(user)
        .await
        .assert_redirect();

    QuizSession::query()
        .order_by(QuizSession::id.desc())
        .first_or_fail()
        .await
}

async fn finish(app: &Application, user: &User, session: &QuizSession) -> laravel::Result<()> {
    for answered in 1..=6 {
        let question = current(session.id).await?;
        let progress = send(app, user, session.id, question.id, right(&question.content)).await;

        assert_eq!(progress["answered"], answered);
        assert_eq!(progress["question"].is_null(), answered == 6);
    }

    Ok(())
}

#[laravel::test]
async fn finishing_a_round_opens_the_next_and_earns_a_sticker(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;

    app.post(format!("/main/{}/menghitung/2", child.id))
        .acting_as(&user)
        .await
        .assert_forbidden();

    let first = start(&app, &user, &child, "menghitung", 1).await?;
    finish(&app, &user, &first).await?;

    let levels = QuizQuestion::query().pluck(QuizQuestion::level).await?;
    assert_eq!(levels, [1; 6]);

    app.get(format!("/main/{}", child.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Play/Topics")
        .equals("topics.0.rounds", json!(["done", "open", "locked"]))
        .equals("topics.1.rounds", json!(["open", "locked", "locked"]));
    app.get(format!("/main/{}/stiker", child.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Play/Stickers")
        .equals("slots.0.earned", true)
        .equals("slots.1.earned", false);

    let second = start(&app, &user, &child, "menghitung", 2).await?;
    assert_ne!(second.id, first.id);
    assert_eq!(second.level, 2);
    assert_eq!(current(second.id).await?.level, 2);

    Ok(())
}

#[laravel::test]
async fn a_finished_round_can_be_played_again(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let first = start(&app, &user, &child, "membandingkan", 1).await?;

    app.get(format!("/kuis/{}", first.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .equals("isReplay", false);
    finish(&app, &user, &first).await?;

    let again = start(&app, &user, &child, "membandingkan", 1).await?;
    assert_ne!(again.id, first.id);
    app.get(format!("/kuis/{}", again.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .equals("isReplay", true);
    app.get(format!("/main/{}", child.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .equals("topics.1.rounds.0", "done");

    Ok(())
}

#[laravel::test]
async fn a_wrong_answer_keeps_the_question_and_counts_against_first_try(
    app: Application,
) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let session = start(&app, &user, &child, "mengurangi", 1).await?;
    let question = current(session.id).await?;

    let progress = send(&app, &user, session.id, question.id, wrong(&question.content)).await;
    assert_eq!(progress["answered"], 0);
    assert_eq!(progress["question"]["id"], question.id);

    let progress = send(&app, &user, session.id, question.id, right(&question.content)).await;
    assert_eq!(progress["answered"], 1);
    assert_eq!(progress["first_try"], 0);

    Ok(())
}

#[laravel::test]
async fn two_struggles_bring_an_easier_question(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let first = start(&app, &user, &child, "menambah", 1).await?;
    finish(&app, &user, &first).await?;
    let session = start(&app, &user, &child, "menambah", 2).await?;

    for is_right in [false, false, true, true] {
        let question = current(session.id).await?;
        if !is_right {
            send(&app, &user, session.id, question.id, wrong(&question.content)).await;
        }
        send(&app, &user, session.id, question.id, right(&question.content)).await;
    }

    let levels = QuizQuestion::query()
        .filter(QuizQuestion::quiz_session_id.eq(session.id))
        .order_by(QuizQuestion::position)
        .pluck(QuizQuestion::level)
        .await?;
    assert_eq!(levels, [2, 2, 1, 1, 2]);
    assert_eq!(QuizSession::find_or_fail(session.id).await?.level, 2);

    Ok(())
}

#[laravel::test]
async fn sending_a_correct_answer_twice_changes_nothing(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let session = start(&app, &user, &child, "menghitung", 1).await?;
    let question = current(session.id).await?;

    let first = send(&app, &user, session.id, question.id, right(&question.content)).await;
    let second = send(&app, &user, session.id, question.id, right(&question.content)).await;

    assert_eq!(first, second);
    assert_eq!(QuizQuestion::query().count().await?, 2);

    Ok(())
}

#[laravel::test]
async fn an_unfinished_round_is_resumed(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let session = start(&app, &user, &child, "bentuk-pola", 1).await?;
    let question = current(session.id).await?;
    send(&app, &user, session.id, question.id, right(&question.content)).await;

    let resumed = start(&app, &user, &child, "bentuk-pola", 1).await?;

    assert_eq!(resumed.id, session.id);
    assert_eq!(
        QuizSession::query()
            .filter(QuizSession::topic.eq(Topic::BentukPola))
            .count()
            .await?,
        1
    );
    app.get(format!("/kuis/{}", session.id))
        .acting_as(&user)
        .await
        .assert_ok();

    Ok(())
}

#[laravel::test]
async fn malformed_answers_and_unknown_topics_are_refused(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let session = start(&app, &user, &child, "menghitung", 1).await?;
    let question = current(session.id).await?;
    let url = format!("/kuis/{}/jawaban", session.id);

    for body in [
        json!({ "question_id": question.id, "elapsed_ms": 1 }),
        json!({ "question_id": question.id, "elapsed_ms": 1, "choice": 0, "placed": [0] }),
        json!({ "question_id": question.id, "elapsed_ms": -1, "choice": 0 }),
    ] {
        app.post(&url)
            .acting_as(&user)
            .json(body)
            .await
            .assert_unprocessable();
    }

    for path in ["fisika/1", "animals/1", "menghitung/0", "menghitung/4"] {
        app.post(format!("/main/{}/{path}", child.id))
            .acting_as(&user)
            .await
            .assert_not_found();
    }

    Ok(())
}

#[laravel::test]
async fn a_retired_topic_keeps_its_sticker_and_asks_nothing(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let finished = create!(QuizSession {
        child_id: child.id,
        topic: Topic::Animals,
        level: 1,
        finished_at: Some(laravel::now()),
    })
    .await?;
    create!(QuizSession {
        child_id: child.id,
        topic: Topic::Numbers,
        level: 1,
        finished_at: None,
    })
    .await?;

    app.get(format!("/main/{}", child.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .has_count("topics", 10)
        .equals("keptStickers", 1);
    app.get(format!("/main/{}/stiker", child.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .has_count("slots", 31)
        .equals("slots.15.topic", "animals")
        .equals("slots.15.retired", true);
    app.get(format!("/kuis/{}", finished.id))
        .acting_as(&user)
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn another_family_cannot_look_or_play(app: Application) -> laravel::Result<()> {
    let (user, child) = family().await?;
    let session = start(&app, &user, &child, "menghitung", 1).await?;
    let question = current(session.id).await?;
    let stranger = User::factory().create().await?;

    app.get(format!("/main/{}", child.id))
        .acting_as(&stranger)
        .await
        .assert_not_found();
    app.post(format!("/main/{}/menghitung/1", child.id))
        .acting_as(&stranger)
        .await
        .assert_not_found();
    app.get(format!("/main/{}/stiker", child.id))
        .acting_as(&stranger)
        .await
        .assert_not_found();
    app.get(format!("/kuis/{}", session.id))
        .acting_as(&stranger)
        .await
        .assert_not_found();
    app.post(format!("/kuis/{}/jawaban", session.id))
        .acting_as(&stranger)
        .json(json!({ "question_id": question.id, "elapsed_ms": 1, "choice": 0 }))
        .await
        .assert_not_found();

    Ok(())
}
