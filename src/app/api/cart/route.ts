import { error } from "console";
import { NextApiRequest } from "next";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";


export async function GET(req:NextApiRequest) {
    const token =await getToken({req})
    if(!token){
        return NextResponse.json({error:'',satus:401})
    }
    const rep=await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
        headers:{
            token:token.token,
            "Content-Type": "application/json",

        }
    })
    const payload = await rep.json();
    console.log(payload)
    return NextResponse.json(payload)
    
}