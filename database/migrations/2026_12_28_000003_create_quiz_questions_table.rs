use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("quiz_questions", |table| {
            table.id();
            table.foreign_id("quiz_session_id").constrained().cascade_on_delete();
            table.small_integer("position");
            table.small_integer("level");
            table.jsonb("content");
            table.integer("wrong_attempts").default(0);
            table.integer("elapsed_ms").nullable();
            table.timestamp("answered_at").nullable();
            table.timestamps();

            table.unique(["quiz_session_id", "position"]);
        })
        .await
}
