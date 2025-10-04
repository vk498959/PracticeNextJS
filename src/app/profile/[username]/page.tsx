'use client'
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import axios from "axios"
export default function Profile(){
    const [userDetail,setUserDetail]=useState(null)
    const username=useParams()
    useEffect(()=>{
        if (!username) return; 
        async function getProfileData(){
            var a=await axios.get(`/api/profile/${username.username}`)
            let user=a.data.userData[0]
            setUserDetail(user)
        }
        getProfileData()
    },[username])
 
    return(
        <>
            <h1>Here are the Details of {username.username}</h1>

      {userDetail ? (
        <div>
          <p>Full Name: {userDetail.fullname}</p>
          <p>Email: {userDetail.email}</p>
          <p>DOB: {userDetail.dob}</p>
          <p>Username: {userDetail.username}</p>
          <p>Mobile Number: {userDetail.mob}</p>
          <p>gender: {userDetail.gender}</p>
          <p>purpose: {userDetail.purpose}</p>
            
        </div>
      ) : (
        <p>Loading user data...</p>
      )}
        </>
    )
}