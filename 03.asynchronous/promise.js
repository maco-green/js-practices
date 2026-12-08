import sqlite3 from "sqlite3";
const db = new sqlite3.Database(":memory:");

function run(db, sql) {
  return new Promise((resolve, reject) => {
    db.run(sql, function (err) {
      if (err) {
        reject(err);
      } else {
        resolve(this);
      }
    });
  });
}

function all(db, sql) {
  return new Promise((resolve, reject) => {
    db.all(sql, function (err, rows) {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

run(
  db,
  "CREATE TABLE books(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
)
  .then(() => {
    return run(db, "INSERT INTO books (title) VALUES('植物図鑑')");
  })
  .then((result) => {
    console.log(result.lastID);
    return all(db, "SELECT * FROM books");
  })
  .then((rows) => {
    console.log(rows);
    return run(db, "DROP TABLE books");
  });
