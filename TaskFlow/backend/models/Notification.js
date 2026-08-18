import db from "../database/database.js";


const Notification = {



async create(data){


const result = await db.run(

`
INSERT INTO notifications

(user_id,message)

VALUES(?,?)

`,

[

data.user_id,

data.message

]

);


return result.lastID;


},






async getByUser(userId){


return await db.all(

`
SELECT *

FROM notifications

WHERE user_id=?

ORDER BY created_at DESC

`,

[userId]

);


}


};


export default Notification;