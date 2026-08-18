import express from "express";

import auth from "../middleware/auth.js";


import {

createTask,

getTasks,

updateTask,

updateTaskStatus,

deleteTask


} from "../controllers/taskController.js";



const router = express.Router();





// Create Task

router.post(

"/",

auth,

createTask

);





// Get Tasks by Project

router.get(

"/project/:projectId",

auth,

getTasks

);





// Update full Task

router.put(

"/:id",

auth,

updateTask

);





// Update Status (Kanban Drag & Drop)

router.patch(

"/:id/status",

auth,

updateTaskStatus

);





// Delete Task

router.delete(

"/:id",

auth,

deleteTask

);




export default router;