import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api/axios";

import ProjectCard from "../components/ProjectCard";

import { useAuth } from "../context/AuthContext";



export default function Dashboard(){


    const { user, logout } = useAuth();


    const navigate = useNavigate();



    const [projects,setProjects] = useState([]);


    const [name,setName] = useState("");

    const [description,setDescription] = useState("");

    const [error,setError] = useState("");







    // ======================
    // Load Projects
    // ======================

    async function loadProjects(){


        try{


            const response = await api.get(
                "/projects"
            );


            setProjects(response.data);



        }catch(err){


            console.log(err);


            setError(
                "Failed to load projects"
            );


        }


    }









    useEffect(()=>{


        loadProjects();


    },[]);









    // ======================
    // Create Project
    // ======================

    async function createProject(e){


        e.preventDefault();



        try{


            await api.post(

                "/projects",

                {

                    name,

                    description

                }

            );



            setName("");

            setDescription("");



            loadProjects();




        }catch(err){


            console.log(err);


            setError(
                "Failed to create project"
            );


        }


    }









    // ======================
    // Delete Project
    // ======================

    async function deleteProject(id){



        const confirmDelete = window.confirm(

            "Are you sure you want to delete this project?"

        );



        if(!confirmDelete)

            return;






        try{


            await api.delete(

                `/projects/${id}`

            );



            loadProjects();




        }catch(err){



            console.log(err);



            alert(

                err.response?.data?.message ||

                "Delete failed"

            );


        }


    }









    return (


        <div className="min-h-screen bg-gray-100 p-8">





            <div className="flex justify-between items-center mb-8">



                <div>


                    <h1 className="text-3xl font-bold">

                        Welcome {user?.name}

                    </h1>



                    <p className="text-gray-600">

                        Your Projects

                    </p>


                </div>







                <button


                    onClick={logout}


                    className="bg-red-500 text-white px-4 py-2 rounded"


                >

                    Logout

                </button>



            </div>









            <form


                onSubmit={createProject}


                className="bg-white p-6 rounded-lg shadow mb-8"


            >




                <h2 className="text-xl font-bold mb-4">

                    Create Project

                </h2>







                <input


                    className="border p-3 w-full mb-3 rounded"


                    placeholder="Project name"


                    value={name}


                    onChange={
                        e=>setName(e.target.value)
                    }


                    required


                />








                <textarea


                    className="border p-3 w-full mb-3 rounded"


                    placeholder="Description"


                    value={description}


                    onChange={
                        e=>setDescription(e.target.value)
                    }


                />








                <button


                    className="bg-green-600 text-white px-5 py-2 rounded"


                >

                    Create

                </button>





            </form>









            {

                error &&


                <p className="text-red-500 mb-4">


                    {error}


                </p>


            }









            <div className="grid md:grid-cols-3 gap-6">





                {

                    projects.map(project=>(


                        <div

                            key={project.id}

                            className="bg-white p-5 rounded shadow"

                        >




                            <h2 className="text-xl font-bold">

                                {project.name}

                            </h2>





                            <p className="text-gray-600 mt-2">

                                {project.description}

                            </p>







                            <div className="flex gap-3 mt-5">





                                <button


                                    onClick={()=>navigate(

                                        `/board/${project.id}`

                                    )}


                                    className="bg-blue-600 text-white px-4 py-2 rounded"


                                >

                                    Open Board

                                </button>







                                <button


                                    onClick={()=>deleteProject(project.id)}


                                    className="bg-red-600 text-white px-4 py-2 rounded"


                                >

                                    Delete

                                </button>





                            </div>





                        </div>



                    ))


                }






            </div>





        </div>


    );


}