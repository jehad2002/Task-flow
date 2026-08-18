import { Link } from "react-router-dom";


export default function ProjectCard({project}){


    return (

        <div className="bg-white shadow-md rounded-lg p-5">


            <h2 className="text-xl font-bold mb-2">

                {project.name}

            </h2>


            <p className="text-gray-600 mb-4">

                {project.description}

            </p>



            <Link

                to={`/board/${project.id}`}

                className="bg-blue-600 text-white px-4 py-2 rounded"

            >

                Open Board

            </Link>


        </div>

    );

}