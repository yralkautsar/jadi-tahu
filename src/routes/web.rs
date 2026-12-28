use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{
    answers, children, dashboard, home, login, pin, play, quiz_sessions, registration, stickers,
};
use crate::http::middleware::require_parent;

pub fn routes(route: &mut Router) {
    route.get("/", home::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/masuk", login::create);
        route.post("/masuk", login::store);
        route.get("/daftar", registration::create);
        route.post("/daftar", registration::store);
    });

    route.fallback(async || laravel::abort(404));

    route.middleware(Authenticate).group(|route| {
        route.post("/keluar", login::destroy);

        route.get("/main", play::index);
        route.get("/main/{child}", play::show);
        route.get("/main/{child}/stiker", stickers::index);
        route.post("/main/{child}/{topic}/{level}", quiz_sessions::store);
        route.get("/kuis/{quiz_session}", quiz_sessions::show);
        route.post("/kuis/{quiz_session}/jawaban", answers::store);

        route.get("/orangtua/pin", pin::create);
        route.post("/orangtua/pin", pin::store);
        route.put("/orangtua/pin", pin::update);

        route.middleware(require_parent).group(|route| {
            route.get("/orangtua", dashboard::show);
            route.post("/orangtua/anak", children::store);
            route.patch("/orangtua/anak/{child}", children::update);
            route.delete("/orangtua/anak/{child}", children::destroy);
        });
    });
}
