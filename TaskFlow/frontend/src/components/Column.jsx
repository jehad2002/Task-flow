import { Droppable } from "@hello-pangea/dnd";

import TaskCard from "./TaskCard";



export default function Column({title,id,tasks}){


return (

<div className="bg-gray-200 p-4 rounded w-80">





<h2 className="font-bold text-xl mb-4">

{title}

</h2>







<Droppable

droppableId={id}

>


{

(provided)=>(


<div


ref={provided.innerRef}


{...provided.droppableProps}



className="min-h-[200px]"



>



{

tasks.map((task,index)=>(


<TaskCard


key={task.id}


task={task}


index={index}


/>


))


}





{provided.placeholder}





</div>



)


}



</Droppable>





</div>

);


}