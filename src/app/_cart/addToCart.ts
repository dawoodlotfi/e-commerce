import { getRealToken } from "./getRealToken"



export async function addToCart( productId: string ){
    const token= await getRealToken();
      if(!token){
        throw new Error('please lodin frist')
    }
const resp = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
    method:'POST',
  
    headers:{
        token:token,
        'Content-Type': 'application/json'

    },
    body:JSON.stringify({
            productId: productId
        })
})
const payload =await resp.json()
console.log(payload)
return payload
}