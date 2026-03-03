'use client'

import { Button } from '@/components/ui/button'
import { CardFooter } from '@/components/ui/card'
import React from 'react'
import { addToCart } from './addToCart'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

export default function ButtonCart({productId}:{productId:string}) {
   const queryClient= useQueryClient()
    const{data,isPaused,error,isError,mutate:addCart}=useMutation({
        mutationFn:addToCart,
        onSuccess:(data:any)=>{
           toast.success(data?.message)
           queryClient.invalidateQueries({queryKey:['get_cart']})
        } ,
        onError:()=>{
            toast.error('login frist')

    }
})
console.log(data)

  return (<>
  
      <CardFooter className="flex justify-between items-center">
        
            <Button onClick={()=>{addCart(productId)}} className=""  color="green">add to cart</Button>


           <div>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg>
           </div>



        
      </CardFooter>
  </>

  )
}
