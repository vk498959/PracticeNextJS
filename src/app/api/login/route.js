import { NextResponse } from 'next/server';
import db from "../../../dbConfig/db"
import user from '../../../../models/user'
db()
export  async function POST(req){
    const body=await req.json()
    const {email, password}=body
    const data=await user.find({email,password})
    if(data.length>0){
        return NextResponse.json({message:"user Logged In",userDetail:data}, {status:201})
    }else{
        return NextResponse.json({message:"user not Exist"},{status:202})
    }
}