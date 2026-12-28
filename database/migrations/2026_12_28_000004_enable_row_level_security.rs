use laravel::db::Transaction;

// Supabase publishes the `public` schema through its Data API. Row level security without
// policies closes that door, while the application still reads and writes as the table owner.
// A migration that adds a table has to do the same for it.
pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.query(
        "DO $$
         DECLARE name text;
         BEGIN
             FOR name IN SELECT tablename FROM pg_tables WHERE schemaname = current_schema() LOOP
                 EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', name);
             END LOOP;
         END $$",
    )
    .statement()
    .await?;

    Ok(())
}
