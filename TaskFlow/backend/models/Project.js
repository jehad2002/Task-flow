import db from "../database/database.js";


const Project = {





// =======================
// Create Project
// =======================

async create(project){


const result = await db.run(

`
INSERT INTO projects

(name, description, owner_id)

VALUES (?, ?, ?)

`,

[

project.name,

project.description,

project.owner_id

]

);



return result.lastID;


},







// =======================
// Get Projects By User
// =======================

async getByUser(userId){


return await db.all(

`

SELECT projects.*

FROM projects


JOIN project_members

ON projects.id = project_members.project_id


WHERE project_members.user_id = ?



UNION



SELECT *

FROM projects


WHERE owner_id = ?



`,

[

userId,

userId

]

);


},







// =======================
// Find Project By ID
// =======================

async findById(id){


return await db.get(

`

SELECT *

FROM projects

WHERE id = ?

`,

[id]

);


},







// =======================
// Get Project Members
// =======================

async getMembers(projectId){


return await db.all(

`

SELECT

users.id,

users.name,

users.email,

project_members.role


FROM project_members


JOIN users


ON project_members.user_id = users.id


WHERE project_members.project_id = ?


`,

[

projectId

]

);


},







// =======================
// Add Member
// =======================

async addMember(

projectId,

userId,

role = "member"

){


return await db.run(

`

INSERT INTO project_members

(project_id,user_id,role)

VALUES(?,?,?)

`,

[

projectId,

userId,

role

]

);


},







// =======================
// Check Owner
// =======================

async isOwner(

projectId,

userId

){


return await db.get(

`

SELECT *

FROM projects


WHERE id = ?

AND owner_id = ?

`,

[

projectId,

userId

]

);


},







// =======================
// Check Member
// =======================

async isMember(

projectId,

userId

){


return await db.get(

`

SELECT *

FROM project_members


WHERE project_id = ?

AND user_id = ?

`,

[

projectId,

userId

]

);


},







// =======================
// Delete Project
// =======================

async delete(id){


return await db.run(

`

DELETE FROM projects

WHERE id = ?

`,

[id]

);


}





};



export default Project;