import { getRealToken } from "./getRealToken"



export async function ClearAll( ){
    const token= await getRealToken();
      if(!token){
        throw new Error('please lodin frist')
    }
const resp = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
    method:'DELETE',
  
    headers:{
        token:token,
        'Content-Type': 'application/json'

    }
   
})
const payload =await resp.json()
console.log(payload)
return payload
}