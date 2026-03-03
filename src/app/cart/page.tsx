'use client'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { loginCartInterface } from '../_card/logincartintaerface'
import { deletCart } from '../_cart/Delet_Cart'
import toast from 'react-hot-toast'
import { updataItem } from '../_cart/Updata_Cart'
import { ClearAll } from '../_cart/clearAll'
import Link from 'next/link'

export default function Cart() {

////updata items change on cart
const qeryClient=useQueryClient()


  ////get items
  const{data:dataItem ,isLoading ,isError}=useQuery<loginCartInterface>({
    queryKey:['get_cart'],
    queryFn:async()=>{
      const rep =await fetch('/api/cart')
      const payload= await rep.json();
      
      return payload
    }

  })
  console.log("my data ",dataItem)

/////delet item
const{mutate:deletItem}=useMutation({
  mutationFn:deletCart,
  onSuccess:()=>{
    toast.success('delted done')
    qeryClient.invalidateQueries({queryKey:['get_cart']})
  },
  onError:()=>{
    toast.error('erro try again')
    
  }
})
////updata item
const{mutate:Updata_Item}=useMutation({
  mutationFn:updataItem,
  onSuccess:()=>{
    toast.success('updated done')
    qeryClient.invalidateQueries({queryKey:['get_cart']})
  },
  onError:()=>{
    toast.error('erro try again')
    
  }
})
function hadel_Updata(productId:string,count:number){
  Updata_Item({productId,count})

}
////clear all
const{mutate:clearCart}=useMutation({
  mutationFn:ClearAll,
  onSuccess:()=>{
    toast.success('deleted done')
    
    qeryClient.invalidateQueries({queryKey:['get_cart']})
    window.location.href='/'
  },
  onError:()=>{
    toast.error('erro try again')
    
  }
})

//////
  if(isLoading){
    return <h1>looooading</h1>
  }
  if(isError){
    return <h1>errror</h1>
  }

  return (<>
  <div className="flex">
    {dataItem?.numOfCartItems > 0 ? <div className='w-3/4'>
    <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
  <table className="w-full text-sm text-left rtl:text-right text-body">
    <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
      <tr>
        <th scope="col" className="px-16 py-3">
          <span className="sr-only">Image</span>
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Product
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Qty
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Price
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
      {dataItem?.data.products.map((elem)=>{ return     <tr key={elem._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
        <td className="p-4">
          <img src={elem.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt="Apple Watch" />
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
         {elem.product.title}
        </td>
        <td className="px-6 py-4">
          <form className="max-w-xs mx-auto">
            <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
            <div className="relative flex items-center">
              <button onClick={()=>{hadel_Updata(elem.product._id,elem.count-1)}} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
              </button>
            
              <span  id="counter-input-1" data-input-counter className="shrink-0 text-heading mx-3 border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 text-center">{elem.count}  </span>
              <button onClick={()=>{hadel_Updata(elem.product._id,elem.count+1)}} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
              </button>
            </div>
          </form>
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {elem.price} EP
        </td>
        <td className="px-6 py-4">
          <span  className="font-medium text-fg-danger hover:underline">
   
<svg
  onClick={() => deletItem(elem.product._id)}
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 24 24"
  strokeWidth={1.5}
  stroke="currentColor"
  className="text-red-600 font-bold size-6"
>
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
  />
</svg>


          </span>
        </td>
      </tr>})}
       
      
    
   
    </tbody>
  </table>
  <button onClick={()=>{clearCart()}} className='w-full my-3.5 bg-red-600 rounded-2xl '> clear items</button>
</div>
    </div> :<p className='text-center text-4xl mt-33 w-3/4'>No Items </p>}
    
   

    <div className='w-1/4'>
    <div className='m-2'>
       <p className='text-2xl'> Number of items :
        <span className='text-3xl text-green-600'>{dataItem?.numOfCartItems}</span></p>
    <p className='text-2xl'> Total price  :
      <span className='text-3xl text-green-600'>{dataItem?.data.totalCartPrice} EGP</span></p>

      <button className=' w-1/2 my-3.5 bg-green-600 rounded-2xl '> 
      <Link href={`/checkout/${dataItem?.cartId}`}>buy now</Link>
      </button>

    </div>
   
    </div>

  </div>
  


</>
   
  )
}
