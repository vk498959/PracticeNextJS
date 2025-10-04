import { NextResponse } from "next/server";
import user from '../../../../models/user'
import db from "../../../dbConfig/db"
db()
export async function POST(request){
    let body=await request.json()
    const {fullname,email,username,password,mob}=body
    let a=new user({fullname,email,username,password,mob})
    let res=await a.save()
    
    return NextResponse.json({message:"res"},{status:201})
}