import { getToken } from "next-auth/jwt";
import { NextURL } from "next/dist/server/web/next-url";
import { NextRequest, NextResponse } from "next/server";

const protect =['/cart','/profile']
const authRoot=['/login','/signin']
export async function middleware(req:NextRequest){
    const token =await getToken({req})
    if(protect.includes(req.nextUrl.pathname)){
        if(token){
            return NextResponse.next()
        }else{
            let redirectUrl= new URL('/login','http://localhost:3000')
            redirectUrl.searchParams.set('callbackUrl',req.nextUrl.pathname)
            return NextResponse.redirect(redirectUrl)
        }
    }

      if(authRoot.includes(req.nextUrl.pathname)){
        if(!token){
            return NextResponse.next()
        }else{
            let redirectUrl= new URL('/','http://localhost:3000')
            return NextResponse.redirect(redirectUrl)
        }
    }
 NextResponse.next()
}