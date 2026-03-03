import { autheOption } from './../../../../auth';
import NextAuth from "next-auth";

const handelar = NextAuth(autheOption)

export{
    handelar as GET ,     handelar as POST

}