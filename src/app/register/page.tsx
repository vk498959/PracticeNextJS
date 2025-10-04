'use client'
import { useState } from "react"
import axios from "axios"
export default function Register(){
    const [userData,setUserData]=useState({
        fullname:"",
        username:"",
        email:"",
        password:"",
        mob:""

})

const setuserhandler=(e)=>{
    const {value,id}=e.target
    setUserData((prev)=>({...prev,[id]:value}))
}
    return(
        <>
        <h1>Enter your Detail For Register</h1>
        <input onChange={setuserhandler} type="text" value={userData.fullname} placeholder="Enter your name" id="fullname" />
        <input onChange={setuserhandler} type="text" value={userData.username} placeholder="Enter unique username" id="username" />
        <input onChange={setuserhandler} type="text" value={userData.email} placeholder="Enter your email" id="email" />
        <input onChange={setuserhandler} type="text" value={userData.password} placeholder="Enter your Password" id="password" />
        <input onChange={setuserhandler} type="text" value={userData.mob} placeholder="Enter your mobile Number" id="mob" />
        <button onClick={async()=>{
           let con= confirm("are you Sure you want to submit this form");
           if(!con) return;
            let res= await axios.post("/api/register",{...userData})
            console.log(res)
            setUserData((prev)=>({...prev,email:"",username:""}))
        }}>Register</button>
        </>
    )
}