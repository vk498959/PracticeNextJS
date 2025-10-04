'use client'
import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
export default function Page(){
const route=useRouter()
const [userlogin,setuserLogin]=useState({
    email:"",
    password:""
})
const loginHandler=(e)=>{
    const{value,id}=e.target
    setuserLogin((prev)=>({...prev,[id]:value}))
}
    return(
        <>
            <h1>For Login</h1>
            <input onChange={loginHandler} value={userlogin.email} type="text" placeholder="Enter your Email Id" id="email" />
            <input onChange={loginHandler} value={userlogin.password} type="password" id="password" placeholder="Enter your password" />
            <button onClick={async ()=>{
                let a=await axios.post("/api/login",{...userlogin})
                
                 if(a.status==201){
                    route.push(`/profile/${a.data.userDetail[0].username}`)
                 }else{
                    alert("Username or Password is invalid")
                    route.refresh()
                    // route.push('/login')
                 }
            }}>Submit</button>
        </>
    )
}