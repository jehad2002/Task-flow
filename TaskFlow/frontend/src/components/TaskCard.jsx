import { Draggable } from "@hello-pangea/dnd";
import { useState } from "react";

import TaskModal from "./TaskModal";



export default function TaskCard({task,index}){


const [showModal,setShowModal] = useState(false);



return (

<>


<Draggable

draggableId={String(task.id)}

index={index}

>


{
(provided)=>(


<div


ref={provided.innerRef}


{...provided.draggableProps}


{...provided.dragHandleProps}



onClick={()=>setShowModal(true)}



className="bg-white p-4 rounded shadow mb-3 cursor-pointer hover:bg-gray-50"



>



<h3 className="font-bold text-lg">

{task.title}

</h3>





<p className="text-gray-600 mt-2">

{task.description}

</p>





<p className="text-sm text-gray-500 mt-3">

👤 

{task.assigned_name || "Unassigned"}

</p>





</div>



)

}



</Draggable>








{

showModal &&



<TaskModal


task={task}


close={()=>setShowModal(false)}


/>



}



</>

);


}