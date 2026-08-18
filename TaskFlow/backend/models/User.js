import db from "../database/database.js";


const User = {


async create(user){


const result = await db.run(

`
INSERT INTO users
(name,email,password)

VALUES(?,?,?)

`,

[
user.name,
user.email,
user.password
]

);


return result.lastID;


},



async findByEmail(email){


return await db.get(

`
SELECT * FROM users
WHERE email=?

`,

[email]

);


},



async findById(id){


return await db.get(

`
SELECT id,name,email
FROM users
WHERE id=?

`,

[id]

);


}


};


export default User;