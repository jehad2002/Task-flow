import { useEffect, useState } from "react";
import api from "../api/axios";


export default function TaskModal({task,close}){


const [comments,setComments] = useState([]);

const [comment,setComment] = useState("");





async function loadComments(){


const response = await api.get(

`/comments/task/${task.id}`

);


setComments(response.data);


}






useEffect(()=>{


loadComments();


},[]);








async function addComment(e){


e.preventDefault();



await api.post(

"/comments",

{

task_id:task.id,

comment

}

);



setComment("");

loadComments();


}







return (

<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">


<div className="bg-white w-96 p-6 rounded-lg">



<div className="flex justify-between">


<h2 className="text-xl font-bold">

{task.title}

</h2>


<button

onClick={close}

>

❌

</button>


</div>





<p className="mt-4">

{task.description}

</p>





<p className="mt-3 text-sm text-gray-600">

Assigned:
{task.assigned_name || "No one"}

</p>








<hr className="my-4"/>





<h3 className="font-bold mb-3">

Comments

</h3>






<div className="max-h-40 overflow-y-auto">



{

comments.map(item=>(


<div

key={item.id}

className="border-b py-2"

>


<b>

{item.name}

</b>


<p>

{item.comment}

</p>



</div>


))


}



</div>







<form

onSubmit={addComment}

className="mt-4"

>


<input

className="border p-2 w-full"

placeholder="Write comment..."

value={comment}

onChange={e=>setComment(e.target.value)}

/>



<button

className="bg-blue-600 text-white px-4 py-2 mt-2 rounded"

>

Send

</button>



</form>




</div>


</div>

);


}