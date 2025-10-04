import { NextResponse } from "next/server";
import user from '../../../../../models/user';
import db from "../../../../dbConfig/db"
db()
export async function GET(request,context){
  let username=context.params.username
  let userdata=await user.find({username:username})
 return NextResponse.json({message:"SuccessFul",userData:userdata,status:201})
}
export async function PUT(request){

}
export async function DELETE(request){

}