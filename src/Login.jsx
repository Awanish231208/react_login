import React, { useState } from "react";
import Success from "./Success";
import Fail from "./Fail";
import "./Style.css";
export default function Login(){
     const[username, setUsername]=useState('')
     const[password, setPassword]=useState('')
     const[Status, setStatus]=useState(0)
    const handleSubmit=(event)=>{
            event.preventDefault();
            if(password === '123'){
               setStatus(1)
            }
            else {
                setStatus(2)
            }
    }
    if(Status == 1){
                return(
                    <Success />
                );
            }
            else if(Status == 2){
                return(
                    <Fail />
                );
            }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <div className="main-Container">
                <h3>User Login</h3>
                <div className="sub-container">
                    <label for = "username">Username:</label>
                    <br></br>
                    <input type="text" id="name" value={username} onChange={(e) => setUsername(e.target.value)}></input>
                    <br></br>
                    <label for = "password">Password:</label>
                    <br></br>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}></input>
                    <br></br>
                </div>
                <div>
                    <br></br>
                    <button type="submit">Login</button>

                </div>
            </div>
        </form>
        </>
    );
}

