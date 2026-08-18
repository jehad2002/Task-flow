import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";


export default function Register(){


    const navigate = useNavigate();


    const [name,setName] = useState("");

    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");

    const [error,setError] = useState("");




    async function handleSubmit(e){

        e.preventDefault();


        try{


            await api.post(

                "/auth/register",

                {
                    name,
                    email,
                    password
                }

            );


            navigate("/login");



        }catch(err){


            setError(

                err.response?.data?.message ||

                "Registration failed"

            );


        }


    }





    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">


            <form

                onSubmit={handleSubmit}

                className="bg-white shadow-lg p-8 rounded-lg w-96"

            >


                <h1 className="text-3xl font-bold mb-6 text-center">

                    Register

                </h1>




                {
                    error &&

                    <p className="text-red-500 mb-3 text-center">

                        {error}

                    </p>

                }




                <input

                    className="border p-3 w-full mb-4 rounded"

                    placeholder="Name"

                    value={name}

                    onChange={
                        e => setName(e.target.value)
                    }

                />




                <input

                    className="border p-3 w-full mb-4 rounded"

                    type="email"

                    placeholder="Email"

                    value={email}

                    onChange={
                        e => setEmail(e.target.value)
                    }

                />




                <input

                    className="border p-3 w-full mb-4 rounded"

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={
                        e => setPassword(e.target.value)
                    }

                />




                <button

                    type="submit"

                    className="bg-green-600 text-white w-full p-3 rounded hover:bg-green-700"

                >

                    Create Account

                </button>




                <a

                    href="/login"

                    className="block text-center mt-4 text-blue-600 hover:underline"

                >

                    Already have an account? Login

                </a>



            </form>


        </div>

    );

}