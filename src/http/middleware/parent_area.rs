use laravel::http::{Next, middleware};
use laravel::prelude::*;

use crate::http::handlers::pin;

const UNLOCKED_UNTIL: &str = "parent_unlocked_until";
const UNLOCKED_FOR_SECONDS: i64 = 15 * 60;

/// Sends whoever holds the tablet to the PIN page, until a parent unlocks the area.
/// The time is fixed, because the report polls and would otherwise keep itself open.
#[middleware]
pub async fn require_parent(session: Session, request: Request, next: Next) -> laravel::Result<Response> {
    let unlocked_until: i64 = session.get(UNLOCKED_UNTIL).unwrap_or(0);

    if unlocked_until <= laravel::now().timestamp().as_second() {
        return Ok(redirect!(pin::create).into_response());
    }

    Ok(next.run(request).await)
}

pub fn unlock_parent_area(session: &Session) {
    session.put(
        UNLOCKED_UNTIL,
        laravel::now().timestamp().as_second() + UNLOCKED_FOR_SECONDS,
    );
}

pub fn lock_parent_area(session: &Session) {
    session.forget(UNLOCKED_UNTIL);
}
