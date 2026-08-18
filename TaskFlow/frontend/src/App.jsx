import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";


import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Board from "./pages/Board";


import { useAuth } from "./context/AuthContext";


import socket from "./socket";



export default function App() {



    const { user } = useAuth();





    // ==========================
    // Socket Notifications
    // ==========================

    useEffect(()=>{


        if(user){


            // Join user notification room

            socket.emit(

                "joinUser",

                user.id

            );





            // Receive notifications

            socket.on(

                "notification",

                (data)=>{


                    alert(

                        data.message

                    );


                }

            );


        }




        return ()=>{


            socket.off(

                "notification"

            );


        };



    },[user]);









    return (


        <Routes>



            <Route

                path="/"

                element={

                    user ?

                    <Navigate to="/dashboard" />

                    :

                    <Navigate to="/login" />

                }

            />







            <Route

                path="/login"

                element={<Login />}

            />







            <Route

                path="/register"

                element={<Register />}

            />








            <Route

                path="/dashboard"

                element={


                    user ?

                    <Dashboard />

                    :

                    <Navigate to="/login" />


                }

            />









            <Route

                path="/board/:id"

                element={


                    user ?

                    <Board />

                    :

                    <Navigate to="/login" />


                }

            />







        </Routes>


    );


}