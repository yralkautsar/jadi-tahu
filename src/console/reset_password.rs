use laravel::console::{Console, command};
use laravel::model::update;

use crate::models::User;

/// Set a new password for a parent's account.
#[command("akun:sandi")]
async fn reset_password(
    /// The email address of the account.
    email: String,
    console: &mut Console,
) -> laravel::Result<u8> {
    let Some(mut user) = User::first_where(User::email.eq(email.trim().to_lowercase())).await? else {
        console.error("Tidak ada akun dengan email itu.");

        return Ok(1);
    };

    let password = console
        .password("Kata sandi baru (minimal 8 karakter)")
        .required(true)
        .await?;

    if password.chars().count() < 8 {
        console.error("Kata sandi minimal 8 karakter.");

        return Ok(1);
    }

    update!(user {
        password: password.as_str()
    })
    .await?;
    console.success("Kata sandi sudah diganti.");

    Ok(0)
}
