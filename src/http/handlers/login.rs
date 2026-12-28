use laravel::auth::Auth;
use laravel::config::Section;
use laravel::hash::Password;
use laravel::inertia::{self, Inertia, Page, props};
use laravel::prelude::*;

use crate::config::Registration;
use crate::http::handlers::{play, registration};
use crate::models::User;

#[laravel::auth::page(login)]
pub async fn create(config: Section<Registration>) -> laravel::Result<Page> {
    Ok(inertia::render(
        "Auth/Login",
        props! { canRegister => registration::is_open(&config).await? },
    ))
}

#[laravel::input]
#[validate(anyone)]
pub struct Login {
    #[transform(lowercase)]
    #[validate(required.message("Isi alamat email."), email.message("Alamat email belum benar."))]
    email: String,
    #[validate(required.message("Isi kata sandi."))]
    password: Password,
}

pub async fn store(auth: Auth<User>, form: Valid<Login>) -> laravel::Result<Redirect> {
    auth.attempt(&form.email, &form.password).remember(true).await?;

    Ok(redirect!(play::index))
}

pub async fn destroy(auth: Auth<User>, inertia: Inertia) -> laravel::Result<Redirect> {
    auth.logout().await?;
    inertia.clear_history();

    Ok(redirect!(create))
}
