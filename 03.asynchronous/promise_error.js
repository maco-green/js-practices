import sqlite3 from "sqlite3";
import { run, all } from "./db.js";
const db = new sqlite3.Database(":memory:");

run(
  db,
  "CREATE TABLE books(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
)
  .then(() => {
    return run(db, "INSERT INTO books (title) VALUES(NULL)");
  })
  .catch((err) => {
    console.error(err.message);
  })
  .then(() => {
    return all(db, "SELECT * FROM book");
  })
  .catch((err) => {
    console.error(err.message);
  })
  .then(() => {
    return run(db, "DROP TABLE books");
  });
