use laravel::model::{create, update};
use laravel::prelude::*;

use crate::http::handlers::dashboard;
use crate::models::{Child, User};

#[laravel::input(fills = Child)]
#[validate(authenticated)]
pub struct ChildForm {
    #[validate(required.message("Isi nama panggilan anak."), max_length(30).message("Nama maksimal 30 huruf."))]
    name: String,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<ChildForm>,
) -> laravel::Result<Redirect> {
    create!(Child { user: &user, ..form }).await?;

    Ok(redirect!(dashboard::show))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    Valid(form): Valid<ChildForm>,
) -> laravel::Result<Redirect> {
    let mut child = Child::owned_by(&user, id).await?;
    update!(child { ..form }).await?;

    Ok(redirect!(dashboard::show))
}

pub async fn destroy(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Redirect> {
    Child::owned_by(&user, id).await?.delete().await?;

    Ok(redirect!(dashboard::show))
}
