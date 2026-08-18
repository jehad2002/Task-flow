import express from "express";

import auth from "../middleware/auth.js";

import {
getNotifications
}
from "../controllers/notificationController.js";



const router = express.Router();



router.get(

"/",

auth,

getNotifications

);



export default router;