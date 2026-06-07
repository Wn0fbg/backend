import database from "../db/db.js";

export async function createTabel() {
  try {
    const query = `
       CREATE TABLE IF NOT EXISTS orders (
           id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
           name VARCHAR(100) NOT NULL CHECK (char_length(name) >= 3),
           email VARCHAR(100) NOT NULL UNIQUE,
           comment TEXT NOT NULL
       );
    `;
    await database.query(query);
  } catch (error) {
    console.error("Failed to create table", error);
    process.exit(1);
  }
}
