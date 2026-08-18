import Project from "../models/Project.js";




// =======================
// Create Project
// =======================

export async function createProject(req,res){

try{


const {

name,

description

}=req.body;



const projectId = await Project.create({

name,

description,

owner_id:req.user.id

});




// Add Owner As Member

await Project.addMember(

projectId,

req.user.id,

"owner"

);



res.status(201).json({

message:"Project created successfully",

projectId

});



}catch(error){


res.status(500).json({

error:error.message

});


}


}









// =======================
// Get User Projects
// =======================

export async function getProjects(req,res){

try{


const projects = await Project.getByUser(

req.user.id

);



res.json(projects);



}catch(error){


res.status(500).json({

error:error.message

});


}


}









// =======================
// Get Project Members
// =======================

export async function getProjectMembers(req,res){

try{



// Check User Is Member

const member = await Project.isMember(

req.params.id,

req.user.id

);



if(!member){


return res.status(403).json({

message:"You are not a member of this project"

});


}





const members = await Project.getMembers(

req.params.id

);



res.json(members);



}catch(error){


res.status(500).json({

error:error.message

});


}


}









// =======================
// Add Member To Project
// =======================

export async function addProjectMember(req,res){

try{


// Only Owner Can Add Members

const owner = await Project.isOwner(

req.params.id,

req.user.id

);




if(!owner){


return res.status(403).json({

message:"Only project owner can add members"

});


}







const {

user_id,

role

}=req.body;







// Check Existing Member

const exists = await Project.isMember(

req.params.id,

user_id

);




if(exists){


return res.status(400).json({

message:"User already in project"

});


}







await Project.addMember(

req.params.id,

user_id,

role || "member"

);





res.json({

message:"Member added successfully"

});





}catch(error){


res.status(500).json({

error:error.message

});


}


}









// =======================
// Delete Project
// =======================

export async function deleteProject(req,res){

try{



// Check Owner

const owner = await Project.isOwner(

req.params.id,

req.user.id

);





if(!owner){


return res.status(403).json({

message:"Only project owner can delete this project"

});


}







await Project.delete(

req.params.id

);





res.json({

message:"Project deleted successfully"

});






}catch(error){


res.status(500).json({

error:error.message

});


}


}