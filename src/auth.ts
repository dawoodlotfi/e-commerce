import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { email, json } from "zod";
import { FailLogin, sucessLogin } from "./app/_card/interface_login";


export const autheOption:NextAuthOptions={
    pages:{
        signIn: '/login'
    },
       
    providers :[
        Credentials({
            name:'credentials',
            credentials:{
                email:{},
                password:{}
            },
            authorize:async (credential)=>{
                const resp =await fetch(`${process.env.API}/auth/signin`,{
                    method:'POST',
                    body:JSON.stringify({
                        email:credential?.email,
                        password:credential?.password
                    }),
                    headers:{
                        'Content-Type': 'application/json'
                    }

                })
                
                const payload :FailLogin | sucessLogin= await resp.json();
                console.log(payload)
               if('token' in payload){
                 return {
                    id:payload.user.email,
                    user:payload.user,
                    token:payload.token,
                }
            }else{
                throw new Error('invalid email or password') 

               }

               }

        })
    ],
    callbacks:{
        jwt:({token,user})=>{
        if(user){
          token.user= user.user,
          token.token=user.token
        }
        return token
        },
        session:({session , token})=>{
            session.user=token.user
            return session

        }
    }

} 