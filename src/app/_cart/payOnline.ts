import { formInterface } from "../_card/forminterface";
import { getRealToken } from "./getRealToken"



export async function payOnline( cartId:string,shippingAddress:formInterface){
    const token= await getRealToken();
      if(!token){
        throw new Error('please lodin frist')
    }
const resp = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,{
    method:'POST',
  
  
    headers:{
        token:token,
        'Content-Type': 'application/json'

    },
      body:JSON.stringify({
        shippingAddress
    })
    

   
})
const payload =await resp.json()
console.log(payload)
return payload
}