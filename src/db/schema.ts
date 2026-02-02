import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// Initial placeholder schema to verify setup. 
// Full schema definition will be handled in the next task.
export const placeholder = sqliteTable('placeholder', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name'),
});
