import React from 'react'
import CardIem from '../_card/CardIem'
import { ProducatIter } from '../_card/type'
export default async function Product() {
  console.log(process.env.DOMAIN)
 let req = await fetch(`https://ecommerce.routemisr.com/api/v1/products`)
let{data:allprod}:{data:ProducatIter[]}=await req.json()
  
  console.log(allprod)

 return (<>
<div className='pt-4 bg-'>
  <div className='flex flex-wrap gap-x-1'>
  
 {allprod.map((elem)=>{return  <CardIem key={elem._id} elem={elem}/>})}
  </div>

 

    <div>product</div>
</div>
 
  
  </>

  
  )
}
