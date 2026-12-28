use app::http::handlers::{dashboard, login, pin, play};
use app::models::{Child, QuizQuestion, QuizSession, User};
use app::quiz::{Topic, generate};
use laravel::model::create;
use laravel::testing::prelude::*;

const FORM: [(&str, &str); 5] = [
    ("email", "Ayah@Example.com"),
    ("password", "rahasia-ayah"),
    ("child_name", "Rani"),
    ("pin", "2468"),
    ("consent", "1"),
];

fn app_open_to_all() -> Application {
    app::testing::configure()
        .with_env("REGISTRATION_OPEN", "true")
        .create()
}

fn unlocked() -> serde_json::Value {
    json!({ "parent_unlocked_until": laravel::now().timestamp().as_second() + 60 })
}

#[laravel::test]
async fn the_first_visitor_registers_with_a_child(app: Application) -> laravel::Result<()> {
    app.get("/").await.assert_redirect_to("/daftar");
    app.post("/daftar")
        .form(FORM)
        .await
        .assert_redirect_to_route(play::index, ())
        .assert_authenticated();

    let user = User::query().first_or_fail().await?;
    assert_eq!(user.email, "ayah@example.com");
    assert_eq!(Child::query().pluck(Child::name).await?, ["Rani"]);

    Ok(())
}

#[laravel::test]
async fn registration_closes_after_the_first_account(app: Application) -> laravel::Result<()> {
    User::factory().create().await?;

    app.get("/").await.assert_redirect_to("/masuk");
    app.post("/daftar").form(FORM).await.assert_forbidden();
    assert_eq!(User::query().count().await?, 1);

    Ok(())
}

#[laravel::test(app = app_open_to_all)]
async fn registration_can_be_opened(app: Application) -> laravel::Result<()> {
    User::factory().create().await?;

    app.post("/daftar").form(FORM).await.assert_redirect();
    assert_eq!(User::query().count().await?, 2);

    Ok(())
}

#[laravel::test]
async fn registration_checks_every_field(app: Application) {
    app.post("/daftar")
        .from("/daftar")
        .form([("email", "bukan-email"), ("password", "pendek"), ("pin", "12a4")])
        .await
        .assert_redirect_back_with_errors(&["email", "password", "child_name", "pin", "consent"])
        .assert_guest();
}

#[laravel::test]
async fn a_parent_logs_in_and_out(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { email: "ayah@example.com" }).await?;

    app.post("/masuk")
        .from("/masuk")
        .form([("email", "ayah@example.com"), ("password", "salah-salah")])
        .await
        .assert_invalid_messages(&[("email", "Email atau kata sandi belum cocok.")])
        .assert_guest();
    app.post("/masuk")
        .form([("email", "AYAH@example.com"), ("password", "rahasia-ayah")])
        .await
        .assert_authenticated_as(&user);
    app.post("/keluar")
        .acting_as(&user)
        .await
        .assert_redirect_to_route(login::create, ())
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn the_parent_area_needs_the_pin(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/orangtua").await.assert_redirect_to("/masuk");
    app.get("/orangtua")
        .acting_as(&user)
        .await
        .assert_redirect_to_route(pin::create, ());
    app.post("/orangtua/anak")
        .acting_as(&user)
        .form([("name", "Budi")])
        .await
        .assert_redirect_to_route(pin::create, ());
    assert_eq!(Child::query().count().await?, 0);

    app.post("/orangtua/pin")
        .acting_as(&user)
        .form([("pin", "1111")])
        .await
        .assert_invalid(&["pin"]);
    let opened = app
        .post("/orangtua/pin")
        .acting_as(&user)
        .form([("pin", "2468")])
        .await;
    opened.assert_redirect_to_route(dashboard::show, ());
    app.get("/orangtua")
        .acting_as(&user)
        .with_cookies_from(&opened)
        .await
        .assert_ok();

    Ok(())
}

#[laravel::test]
async fn pin_guesses_run_out(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    for _ in 0..5 {
        app.post("/orangtua/pin")
            .acting_as(&user)
            .form([("pin", "0000")])
            .await
            .assert_invalid(&["pin"]);
    }

    app.post("/orangtua/pin")
        .acting_as(&user)
        .form([("pin", "2468")])
        .await
        .assert_invalid_messages(&[("pin", "Terlalu banyak percobaan")]);

    Ok(())
}

#[laravel::test]
async fn the_account_password_replaces_a_forgotten_pin(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.put("/orangtua/pin")
        .acting_as(&user)
        .form([("password", "salah-salah"), ("new_pin", "1357")])
        .await
        .assert_invalid(&["password"]);
    app.put("/orangtua/pin")
        .acting_as(&user)
        .form([("password", "rahasia-ayah"), ("new_pin", "1357")])
        .await
        .assert_redirect_to_route(dashboard::show, ());

    let user = User::find_or_fail(user.id).await?;
    app.post("/orangtua/pin")
        .acting_as(&user)
        .form([("pin", "1357")])
        .await
        .assert_redirect_to_route(dashboard::show, ());

    Ok(())
}

#[laravel::test]
async fn opening_the_play_area_locks_the_parent_area(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let child = create!(Child {
        user: &user,
        name: "Rani"
    })
    .await?;

    app.get(format!("/main/{}", child.id))
        .acting_as(&user)
        .with_session(unlocked())
        .await
        .assert_ok()
        .assert_session_missing("parent_unlocked_until");

    Ok(())
}

#[laravel::test]
async fn a_parent_manages_only_their_own_children(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let child = create!(Child {
        user: &user,
        name: "Rani"
    })
    .await?;
    let other = create!(Child {
        user: &User::factory().create().await?,
        name: "Budi"
    })
    .await?;

    app.patch(format!("/orangtua/anak/{}", child.id))
        .acting_as(&user)
        .with_session(unlocked())
        .form([("name", "Rani Putri")])
        .await
        .assert_redirect();
    assert_eq!(Child::find_or_fail(child.id).await?.name, "Rani Putri");

    app.delete(format!("/orangtua/anak/{}", other.id))
        .acting_as(&user)
        .with_session(unlocked())
        .await
        .assert_not_found();
    app.delete(format!("/orangtua/anak/{}", child.id))
        .acting_as(&user)
        .with_session(unlocked())
        .await
        .assert_redirect();
    assert_eq!(Child::query().pluck(Child::id).await?, [other.id]);

    Ok(())
}

#[laravel::test]
async fn the_dashboard_counts_first_tries(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let child = create!(Child {
        user: &user,
        name: "Rani"
    })
    .await?;
    let session = create!(QuizSession {
        child: &child,
        topic: Topic::Menambah,
        level: 2,
        finished_at: laravel::now(),
    })
    .await?;

    for (position, wrong_attempts) in [(1, 0), (2, 3), (3, 0)] {
        let content = generate(Topic::Menambah, 1, 0, &mut fastrand::Rng::new());
        create!(QuizQuestion {
            quiz_session: &session,
            position,
            level: 1,
            content: (content),
            wrong_attempts,
            elapsed_ms: 5000,
            answered_at: laravel::now(),
        })
        .await?;
    }

    app.get("/orangtua")
        .acting_as(&user)
        .with_session(unlocked())
        .await
        .assert_ok()
        .assert_inertia()
        .component("Parent/Dashboard")
        .equals("children.0.topics.2.answered", 3)
        .equals("children.0.topics.2.first_try", 2)
        .equals("children.0.topics.2.finished_rounds", 1)
        .equals("children.0.recent.0.level", 2)
        .equals("children.0.recent.0.elapsed_ms", 15000);

    Ok(())
}
