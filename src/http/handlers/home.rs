use laravel::auth::Auth;
use laravel::prelude::*;

use crate::http::handlers::{login, play, registration};
use crate::models::User;

pub async fn show(auth: Auth<User>) -> laravel::Result<Redirect> {
    if auth.check().await? {
        return Ok(redirect!(play::index));
    }

    if User::query().exists().await? {
        return Ok(redirect!(login::create));
    }

    Ok(redirect!(registration::create))
}
