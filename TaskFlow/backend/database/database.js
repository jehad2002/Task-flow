import sqlite3 from "sqlite3";
import { open } from "sqlite";


const db = await open({

    filename:"taskflow.db",

    driver:sqlite3.Database

});




// USERS

await db.exec(`

CREATE TABLE IF NOT EXISTS users(

id INTEGER PRIMARY KEY AUTOINCREMENT,

name TEXT NOT NULL,

email TEXT UNIQUE NOT NULL,

password TEXT NOT NULL,

created_at DATETIME DEFAULT CURRENT_TIMESTAMP

);

`);




// PROJECTS

await db.exec(`

CREATE TABLE IF NOT EXISTS projects(

id INTEGER PRIMARY KEY AUTOINCREMENT,

name TEXT NOT NULL,

description TEXT,

owner_id INTEGER,

created_at DATETIME DEFAULT CURRENT_TIMESTAMP,


FOREIGN KEY(owner_id)

REFERENCES users(id)

);

`);




// PROJECT MEMBERS

await db.exec(`

CREATE TABLE IF NOT EXISTS project_members(

id INTEGER PRIMARY KEY AUTOINCREMENT,


project_id INTEGER NOT NULL,


user_id INTEGER NOT NULL,


role TEXT DEFAULT 'member',


FOREIGN KEY(project_id)

REFERENCES projects(id),



FOREIGN KEY(user_id)

REFERENCES users(id)

);

`);





// TASKS

await db.exec(`

CREATE TABLE IF NOT EXISTS tasks(

id INTEGER PRIMARY KEY AUTOINCREMENT,


project_id INTEGER NOT NULL,


assigned_to INTEGER,


title TEXT NOT NULL,


description TEXT,


status TEXT DEFAULT 'TODO',


priority TEXT DEFAULT 'medium',


due_date TEXT,


created_at DATETIME DEFAULT CURRENT_TIMESTAMP,



FOREIGN KEY(project_id)

REFERENCES projects(id),



FOREIGN KEY(assigned_to)

REFERENCES users(id)

);

`);






// COMMENTS

await db.exec(`

CREATE TABLE IF NOT EXISTS comments(

id INTEGER PRIMARY KEY AUTOINCREMENT,


task_id INTEGER NOT NULL,


user_id INTEGER NOT NULL,


comment TEXT NOT NULL,


created_at DATETIME DEFAULT CURRENT_TIMESTAMP,



FOREIGN KEY(task_id)

REFERENCES tasks(id),



FOREIGN KEY(user_id)

REFERENCES users(id)

);

`);







// NOTIFICATIONS

await db.exec(`

CREATE TABLE IF NOT EXISTS notifications(

id INTEGER PRIMARY KEY AUTOINCREMENT,


user_id INTEGER NOT NULL,


message TEXT NOT NULL,


is_read INTEGER DEFAULT 0,


created_at DATETIME DEFAULT CURRENT_TIMESTAMP,



FOREIGN KEY(user_id)

REFERENCES users(id)

);

`);





console.log("Database initialized");



export default db;