import express from "express";

import auth from "../middleware/auth.js";

import {

    createProject,

    getProjects,

    getProjectMembers,

    addProjectMember,

    deleteProject

} from "../controllers/projectController.js";


const router = express.Router();




// ======================
// Create Project
// ======================

router.post(

    "/",

    auth,

    createProject

);






// ======================
// Get User Projects
// ======================

router.get(

    "/",

    auth,

    getProjects

);






// ======================
// Get Project Members
// ======================

router.get(

    "/:id/members",

    auth,

    getProjectMembers

);






// ======================
// Add Member To Project
// ======================

router.post(

    "/:id/members",

    auth,

    addProjectMember

);






// ======================
// Delete Project
// ======================

router.delete(

    "/:id",

    auth,

    deleteProject

);






export default router;