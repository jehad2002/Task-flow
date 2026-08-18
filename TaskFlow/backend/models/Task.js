import db from "../database/database.js";


const Task = {


async create(task){


const result = await db.run(

`
INSERT INTO tasks

(project_id,assigned_to,title,description,status,priority,due_date)

VALUES(?,?,?,?,?,?,?)

`,

[
task.project_id,
task.assigned_to,
task.title,
task.description,
task.status,
task.priority,
task.due_date
]

);


return result.lastID;


},





async getByProject(projectId){


return await db.all(

`
SELECT 

tasks.*,

users.name AS assigned_name


FROM tasks


LEFT JOIN users

ON tasks.assigned_to = users.id


WHERE project_id=?

`,

[projectId]

);


},





async update(id,data){


return await db.run(

`

UPDATE tasks

SET

title=?,

description=?,

status=?,

priority=?,

assigned_to=?

WHERE id=?

`,

[

data.title,

data.description,

data.status,

data.priority,

data.assigned_to,

id

]


);


},





async updateStatus(id,status){


return await db.run(

`

UPDATE tasks

SET status=?

WHERE id=?

`,

[

status,

id

]


);


},





async delete(id){


return await db.run(

`
DELETE FROM tasks

WHERE id=?

`,

[id]

);


}


};


export default Task;