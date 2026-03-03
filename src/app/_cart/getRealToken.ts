'use server'
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";



export async function getRealToken() {
    const testToken=(await cookies()).get('next-auth.session-token')?.value;

    const token=await decode({
        token:testToken,
        secret:process.env.AUTH_SECRET!
        

    })
    return token?.token
    
}