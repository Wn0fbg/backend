import pkg from "pg";

const { Client } = pkg;

const database = new Client({
    user: "postgres",
    host: "localhost",
    database: "scadTech",
    password: "12345678",
    port: 5432
});

try {
  await database.connect();
  console.log("Connected to database");
} catch (error) {
  console.error("Databse connected failed", error);
  process.exit(1);
}

export default database;
