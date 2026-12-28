use laravel::model::{BelongsTo, Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::{QuizSession, User};

#[model]
pub struct Child {
    pub id: i64,
    pub user_id: i64,
    pub name: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
    #[has_many]
    pub quiz_sessions: HasMany<QuizSession>,
}

impl Child {
    pub async fn owned_by(user: &User, id: i64) -> laravel::Result<Child> {
        Child::query()
            .filter(Child::id.eq(id) & Child::user_id.eq(user.id))
            .first_or_fail()
            .await
    }
}

#[factory(Child)]
pub struct ChildFactory;

impl ChildFactory {
    fn definition(_: &mut Faker) -> impl IntoCreate<Child> {
        create!(Child {
            name: "Rani",
            user: User::factory()
        })
    }
}
