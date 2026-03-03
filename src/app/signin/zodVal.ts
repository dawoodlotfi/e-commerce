import { Phone } from "lucide-react";
import * as zod from "zod"

export const schema=zod.object({
    name:zod.string().nonempty('please enter name').max(10,'max length 10')
    .min(3),

    email:zod.string().nonempty('please enter email')
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'invaild email try agin'),

    password:zod.string().nonempty('reduired , please'),
    rePassword:zod.string().nonempty('reduired , please'),
    phone:zod.string().nonempty('enter your phone').regex(/^01[0125][0-9]{8}$/),



   
}).refine((value)=>{return value.password === value.rePassword ;} ,
     {path:['rePassword'] , message:'invaild repassword'})



export let schemaLogin=zod.object({
 

    email:zod.string().nonempty('please enter email')
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'invaild email try agin'),

    password:zod.string().nonempty('reduired , please'),

})     



