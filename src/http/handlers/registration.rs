use laravel::auth::Auth;
use laravel::config::Section;
use laravel::db;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::config::Registration;
use crate::http::handlers::play;
use crate::models::{Child, User};

pub async fn is_open(config: &Registration) -> laravel::Result<bool> {
    Ok(config.open || !User::query().exists().await?)
}

pub async fn create(config: Section<Registration>) -> laravel::Result<Page> {
    Ok(inertia::render(
        "Auth/Register",
        props! { open => is_open(&config).await? },
    ))
}

#[laravel::input]
#[validate(anyone)]
pub struct Register {
    #[transform(lowercase)]
    #[validate(
        required.message("Isi alamat email."),
        email.message("Alamat email belum benar."),
        unique(User::email).message("Email ini sudah punya akun."),
    )]
    email: String,
    #[validate(required.message("Isi kata sandi."), min_length(8).message("Kata sandi minimal 8 karakter."))]
    password: Password,
    #[validate(required.message("Isi nama panggilan anak."), max_length(30).message("Nama maksimal 30 huruf."))]
    child_name: String,
    #[validate(required.message("Isi PIN 4 angka."), digits(4).message("PIN harus 4 angka."))]
    pin: String,
    #[validate(accepted.message("Centang persetujuan ini dulu."))]
    consent: bool,
}

pub async fn store(
    auth: Auth<User>,
    config: Section<Registration>,
    Valid(form): Valid<Register>,
) -> laravel::Result<Redirect> {
    if !is_open(&config).await? {
        laravel::abort!(403);
    }

    let user = db::transaction(async |_| {
        let user = create!(User {
            email: &form.email,
            password: &form.password,
            pin: form.pin.as_str()
        })
        .await?;
        create!(Child {
            user: &user,
            name: &form.child_name
        })
        .await?;

        Ok(user)
    })
    .await?;

    auth.login(&user).remember(true).await?;

    Ok(redirect!(play::index))
}
