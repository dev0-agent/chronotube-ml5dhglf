import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';

// Initialize the SQLite database
const sqlite = new Database('sqlite.db');

// Export the drizzle database instance
export const db = drizzle(sqlite, { schema });
