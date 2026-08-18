import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";

import { Server } from "socket.io";


dotenv.config();


import "./database/database.js";


import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";



const app = express();



// Create HTTP Server

const server = http.createServer(app);




// Socket.io

const io = new Server(server, {


    cors:{


        origin:"http://localhost:5173",


        methods:[

            "GET",

            "POST",

            "PUT",

            "DELETE"

        ]


    }


});





// Make socket available everywhere

global.io = io;






// Middleware


app.use(cors());


app.use(express.json());







// Routes



app.use(

"/api/auth",

authRoutes

);



app.use(

"/api/projects",

projectRoutes

);



app.use(

"/api/tasks",

taskRoutes

);



app.use(

"/api/comments",

commentRoutes

);



app.use(

"/api/notifications",

notificationRoutes

);








// Home


app.get("/",(req,res)=>{


res.json({

message:"TaskFlow API Running"

});


});









// ============================
// Socket.io Events
// ============================


io.on("connection",(socket)=>{


console.log(

"New user connected:",

socket.id

);







// Join User Room (Notifications)

socket.on(

"joinUser",

(userId)=>{


socket.join(

`user_${userId}`

);



console.log(

`User joined room user_${userId}`

);


}

);









// Join Project Room


socket.on(

"joinProject",

(projectId)=>{


socket.join(

`project_${projectId}`

);



console.log(

`Joined project_${projectId}`

);


}

);









// Task Updated


socket.on(

"taskUpdated",

(data)=>{


io.to(

`project_${data.projectId}`

)

.emit(

"taskChanged",

data

);


}

);









// Comment Added


socket.on(

"newComment",

(data)=>{


io.to(

`project_${data.projectId}`

)

.emit(

"commentAdded",

data

);


}

);









// Send Notification


socket.on(

"sendNotification",

(data)=>{


io.to(

`user_${data.userId}`

)

.emit(

"notification",

data

);


}

);









socket.on(

"disconnect",

()=>{


console.log(

"User disconnected:",

socket.id

);


}

);



});









// Start Server


server.listen(

process.env.PORT,

()=>{


console.log(

`Server running on port ${process.env.PORT}`

);


}

);