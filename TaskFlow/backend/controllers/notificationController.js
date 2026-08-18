import Notification from "../models/Notification.js";



export async function getNotifications(req,res){


const notifications = await Notification.getByUser(

req.user.id

);


res.json(notifications);


}