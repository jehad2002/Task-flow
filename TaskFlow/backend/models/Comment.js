import db from "../database/database.js";


const Comment = {



async create(data){


const result = await db.run(

`
INSERT INTO comments

(task_id,user_id,comment)

VALUES(?,?,?)

`,

[
data.task_id,
data.user_id,
data.comment
]

);


return result.lastID;


},




async getByTask(taskId){


return await db.all(

`

SELECT

comments.*,

users.name AS username


FROM comments


JOIN users

ON comments.user_id = users.id


WHERE task_id=?


ORDER BY created_at DESC


`,

[taskId]

);


}



};


export default Comment;