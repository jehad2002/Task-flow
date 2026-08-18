import { useEffect, useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { useParams, useNavigate } from "react-router-dom";

import api from "../api/axios";

import Column from "../components/Column";



export default function Board(){


const { id } = useParams();

const navigate = useNavigate();



const [tasks,setTasks] = useState([]);

const [members,setMembers] = useState([]);



const [showForm,setShowForm] = useState(false);



const [title,setTitle] = useState("");

const [description,setDescription] = useState("");

const [assigned_to,setAssignedTo] = useState("");





// Load Tasks

async function loadTasks(){


try{


const response = await api.get(

`/tasks/project/${id}`

);


setTasks(response.data);



}catch(error){


console.log(error);


}


}







// Load Project Members

async function loadMembers(){


try{


const response = await api.get(

`/projects/${id}/members`

);



setMembers(response.data);



}catch(error){


console.log(error);


}


}







useEffect(()=>{


loadTasks();

loadMembers();


},[]);









// Create Task

async function createTask(e){


e.preventDefault();



try{


await api.post(

"/tasks",

{


project_id:id,


title,


description,


assigned_to: assigned_to || null


}

);




setTitle("");

setDescription("");

setAssignedTo("");

setShowForm(false);



loadTasks();



}catch(error){


console.log(error);


}


}









// Drag And Drop

async function onDragEnd(result){


if(!result.destination)

return;



const taskId = result.draggableId;



const status = result.destination.droppableId;




try{


await api.patch(

`/tasks/${taskId}/status`,

{

status

}

);



loadTasks();



}catch(error){


console.log(error);


}



}








const columns = {


TODO: tasks.filter(

task => task.status === "TODO"

),



DOING: tasks.filter(

task => task.status === "DOING"

),



DONE: tasks.filter(

task => task.status === "DONE"

)


};







return (


<div className="min-h-screen bg-gray-100 p-8">





<div className="flex justify-between items-center mb-8">



<h1 className="text-3xl font-bold">

Project Board

</h1>





<div className="flex gap-3">



<button

onClick={()=>navigate("/dashboard")}

className="bg-gray-700 text-white px-4 py-2 rounded"

>

← Back Dashboard

</button>





<button

onClick={()=>setShowForm(!showForm)}

className="bg-green-600 text-white px-4 py-2 rounded"

>

+ Create Task

</button>



</div>


</div>










{
showForm &&


<form

onSubmit={createTask}

className="bg-white p-6 rounded shadow mb-8"

>



<h2 className="text-xl font-bold mb-4">

New Task

</h2>







<input


className="border p-3 w-full mb-3 rounded"


placeholder="Task title"


value={title}


onChange={e=>setTitle(e.target.value)}


required


/>








<textarea


className="border p-3 w-full mb-3 rounded"


placeholder="Description"


value={description}


onChange={e=>setDescription(e.target.value)}


>

</textarea>








<select


className="border p-3 w-full mb-3 rounded"


value={assigned_to}


onChange={e=>setAssignedTo(e.target.value)}


>


<option value="">


Assign Member


</option>





{

members.map(member=>(


<option

key={member.id}

value={member.id}

>


{member.name}


</option>


))


}



</select>









<button


className="bg-blue-600 text-white px-5 py-2 rounded"


>


Create


</button>





</form>


}









<DragDropContext

onDragEnd={onDragEnd}

>



<div className="flex gap-6">





<Column

title="TODO"

id="TODO"

tasks={columns.TODO}

/>






<Column

title="DOING"

id="DOING"

tasks={columns.DOING}

/>







<Column

title="DONE"

id="DONE"

tasks={columns.DONE}

/>





</div>



</DragDropContext>






</div>


);


}