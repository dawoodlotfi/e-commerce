import { getRealToken } from "./getRealToken"



export async function updataItem( {productId,count}:{productId:string,count:number}){
    const token= await getRealToken();
      if(!token){
        throw new Error('please lodin frist')
    }
const resp = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{
    method:'PUT',
  
  
    headers:{
        token:token,
        'Content-Type': 'application/json'

    },
      body:JSON.stringify({
        count:count
    })
    

   
})
const payload =await resp.json()
console.log(payload)
return payload
}