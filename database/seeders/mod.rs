use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Child, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    let user = create!(User::factory() { email: "ayah@example.com" }).await?;
    create!(Child {
        user: &user,
        name: "Rani"
    })
    .await?;

    Ok(())
}
