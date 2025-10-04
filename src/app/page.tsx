import Link from "next/link"
export default function app(){
    return(
    <>
    <h1>Welcome to Simple Website</h1>
   <div> <Link href="/login">Click for login</Link></div>
   <div> <Link href="/register">Click for register</Link></div>
   <div> <Link href="/aboutUs">Click for About Us</Link></div>
    </>
    )
}