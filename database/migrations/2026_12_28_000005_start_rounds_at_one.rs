use laravel::db::Transaction;

// `level` used to follow the difficulty inside a session, and now names the round a session belongs to.
// Every session made before this change started at level 1.
pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.query("UPDATE quiz_sessions SET level = 1")
        .statement()
        .await?;

    Ok(())
}
