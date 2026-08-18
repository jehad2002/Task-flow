import Task from "../models/Task.js";





export async function createTask(req,res){


try{


const id = await Task.create({


project_id:req.body.project_id,


assigned_to:req.body.assigned_to,


title:req.body.title,


description:req.body.description,


status:"TODO",


priority:req.body.priority || "medium",


due_date:req.body.due_date


});



res.json({

message:"Task created",

taskId:id

});



}catch(error){


res.status(500).json({

error:error.message

});


}


}







export async function getTasks(req,res){


try{


const tasks = await Task.getByProject(

req.params.projectId

);



res.json(tasks);



}catch(error){


res.status(500).json({

error:error.message

});


}


}







// Update all task information

export async function updateTask(req,res){


try{


await Task.update(

req.params.id,

req.body

);



res.json({

message:"Task updated"

});



}catch(error){


res.status(500).json({

error:error.message

});


}


}







// Update only status for Kanban

export async function updateTaskStatus(req,res){


try{


await Task.updateStatus(

req.params.id,

req.body.status

);



res.json({

message:"Task status updated"

});



}catch(error){


res.status(500).json({

error:error.message

});


}


}







export async function deleteTask(req,res){


try{


await Task.delete(

req.params.id

);



res.json({

message:"Task deleted"

});



}catch(error){


res.status(500).json({

error:error.message

});


}


}