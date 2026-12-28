use laravel::hash::{self, Password};
use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::time::ToSpan;
use laravel::validation::invalid;

use crate::http::handlers::dashboard;
use crate::http::middleware::unlock_parent_area;
use crate::models::User;

pub async fn create() -> Page {
    inertia::render("Parent/Pin", props! {})
}

#[laravel::input]
#[validate(authenticated)]
pub struct EnterPin {
    #[validate(required.message("Isi PIN 4 angka."), digits(4).message("PIN harus 4 angka."))]
    pin: String,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    session: Session,
    form: Valid<EnterPin>,
) -> laravel::Result<Redirect> {
    let key = format!("pin:{}", user.id);

    if rate_limit::attempt(&key, Limit::per(5, 10.minutes()))
        .await?
        .is_err()
    {
        invalid!(pin => "Terlalu banyak percobaan. Tunggu beberapa menit, atau buat PIN baru.");
    }

    if !hash::check(&form.pin, &user.pin).await {
        invalid!(pin => "PIN belum cocok.");
    }

    rate_limit::clear(&key).await?;
    unlock_parent_area(&session);

    Ok(redirect!(dashboard::show))
}

#[laravel::input]
#[validate(authenticated)]
pub struct ReplacePin {
    #[validate(required.message("Isi kata sandi akun."), current_password.message("Kata sandi belum cocok."))]
    password: Password,
    #[validate(required.message("Isi PIN baru."), digits(4).message("PIN harus 4 angka."))]
    new_pin: String,
}

pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    session: Session,
    Valid(form): Valid<ReplacePin>,
) -> laravel::Result<Redirect> {
    update!(user {
        pin: form.new_pin.as_str()
    })
    .await?;
    rate_limit::clear(&format!("pin:{}", user.id)).await?;
    unlock_parent_area(&session);

    Ok(redirect!(dashboard::show))
}
