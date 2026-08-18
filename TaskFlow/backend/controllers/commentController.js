import Comment from "../models/Comment.js";



export async function createComment(req,res){


try{


const id =
await Comment.create({

task_id:req.body.task_id,

user_id:req.user.id,

comment:req.body.comment

});



res.json({

message:"Comment added",

commentId:id

});



}catch(error){


res.status(500).json({

error:error.message

});


}


}





export async function getComments(req,res){


try{


const comments =
await Comment.getByTask(
req.params.taskId
);



res.json(comments);



}catch(error){


res.status(500).json({

error:error.message

});


}


}