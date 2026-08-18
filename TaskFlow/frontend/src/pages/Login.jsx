import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";


export default function Login(){

    const navigate = useNavigate();

    const { login } = useAuth();


    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");

    const [error,setError] = useState("");




    async function handleSubmit(e){

        e.preventDefault();


        try{


            const response = await api.post(

                "/auth/login",

                {
                    email,
                    password
                }

            );



            login(

                response.data.token,

                response.data.user

            );



            navigate("/dashboard");



        }catch(err){


            setError(

                err.response?.data?.message ||

                "Login failed"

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

                    Login

                </h1>




                {
                    error &&

                    <p className="text-red-500 mb-3 text-center">

                        {error}

                    </p>

                }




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

                    className="bg-blue-600 text-white w-full p-3 rounded hover:bg-blue-700"

                >

                    Login

                </button>




                <a

                    href="/register"

                    className="block text-center mt-4 text-blue-600 hover:underline"

                >

                    Create new account

                </a>



            </form>


        </div>

    );

}