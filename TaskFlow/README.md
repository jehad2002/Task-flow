### doing node
- npm init -y
- npm install express sqlite3 bcrypt jsonwebtoken cors dotenv
- npm install nodemon --save-dev
- npm install sqlite
- npm run dev

### regester in postman

- post
- http://localhost:3000/api/auth/register

- body json

{
    "name":"Jehad",
    "email":"jehad@test.com",
    "password":"123456"
}

- the output 
{
    "message": "User created",
    "userId": 1
}

### login 
- post
http://localhost:3000/api/auth/login

- body
{
    "email":"jehad@test.com",
    "password":"123456"
}

- the output
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzg1MTcyMjAwLCJleHAiOjE3ODU3NzcwMDB9.Y9NS7w2IpMltcyi6j5hs9DyKJBUeyCSQxCCXhjz-MJE",
    "user": {
        "id": 1,
        "name": "Jehad",
        "email": "jehad@test.com"
    }
}

### creat project in postman

- post
- http://localhost:3000/api/projects

- header 
- Autherization Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzg1MTcyMjAwLCJleHAiOjE3ODU3NzcwMDB9.Y9NS7w2IpMltcyi6j5hs9DyKJBUeyCSQxCCXhjz-MJE

- body 
{
"name":"TaskFlow Website",
"description":"Build project management system"
}

- output
{
    "message": "Project created",
    "projectId": 1
}

### get projjects
- get
- http://localhost:3000/api/projects

- header
- Autherization Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzg1MTcyMjAwLCJleHAiOjE3ODU3NzcwMDB9.Y9NS7w2IpMltcyi6j5hs9DyKJBUeyCSQxCCXhjz-MJE

-output 
[
    {
        "id": 1,
        "name": "TaskFlow Website",
        "description": "Build project management system",
        "owner_id": 1,
        "created_at": "2026-07-27 17:20:11"
    }
]

### delete project

- delete
http://localhost:3000/api/projects/1

- header 

- output 
{
    "message": "Project deleted"
}

### create task

- post
- http://localhost:3000/api/tasks

- header 
- Authorization: Bearer TOKEN

- body 
{
    "project_id":1,
    "assigned_to":1,
    "title":"Build Login Page",
    "description":"Create React login page",
    "priority":"high",
    "due_date":"2026-08-01"
}

- output
{
    "message": "Task created",
    "taskId": 1
}

### get task 

- get 
- http://localhost:3000/api/tasks/project/1

- header 

-output 
[
    {
        "id": 1,
        "project_id": 1,
        "assigned_to": 1,
        "title": "Build Login Page",
        "description": "Create React login page",
        "status": "todo",
        "priority": "high",
        "due_date": "2026-08-01",
        "created_at": "2026-07-27 17:38:07",
        "assigned_name": "Jehad"
    }
]


### change 
- put
http://localhost:3000/api/tasks/1

- header 

- body 
{
"title":"Build Login Page",
"description":"Finished UI",
"status":"done",
"priority":"high",
"assigned_to":1
}

- output

{
    "message": "Task updated"
}


### test comment

- post
http://localhost:3000/api/comments

- header 
- Authorization: Bearer TOKEN

- body 
{
    "task_id":1,
    "comment":"I finished the login page"
}

- output 
{
    "message": "Comment added",
    "commentId": 1
}

### get comment

- get 
http://localhost:3000/api/comments/task/1

- header 
- Authorization: Bearer TOKEN

- output
[
    {
        "id": 1,
        "task_id": 1,
        "user_id": 1,
        "comment": "I finished the login page",
        "created_at": "2026-07-27 17:51:32",
        "username": "Jehad"
    }
]

### in backend download socket.io
- npm install socket.io
- npm install socket.io-client


### get notefication in postman
- get
http://localhost:3000/api/notifications

- header
- Authorization: Bearer TOKEN

- output
[
    {
        "id": 1,
        "user_id": 1,
        "message": "You were assigned a new task",
        "is_read": 0,
        "created_at": "2026-07-27 18:11:44"
    }
]

### doing frontend
- npm create vite@latest frontend -- --template react
- cd frontend 
- npm install
- npm install axios react-router-dom socket.io-client
- npm install tailwindcss @tailwindcss/vite
- npm install @hello-pangea/dnd
- npm install axios react-router-dom socket.io-client @hello-pangea/dnd tailwindcss @tailwindcss/vite
- npm run dev 

### in postman 
- GET

http://localhost:3000/api/tasks/project/1

- header 

- output 

[
    {
        "id": 1,
        "project_id": 1,
        "assigned_to": 1,
        "title": "Build Login Page",
        "description": "Finished UI",
        "status": "done",
        "priority": "high",
        "due_date": "2026-08-01",
        "created_at": "2026-07-27 17:38:07",
        "assigned_name": "Jehad"
    }
]

### change 
- patch
http://localhost:3000/api/tasks/1

- header 
- Authorization: Bearer TOKEN

- body

{
 "status":"DONE"
}

- output

{
    "message": "Task status updated"
}

### 