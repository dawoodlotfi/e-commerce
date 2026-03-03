'use client'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import toast from 'react-hot-toast'
import { formDataUser } from '../_cart/payCash'
import { formInterface } from '../_card/forminterface'
import { payOnline } from '../_cart/payOnline'
export default function CheckOutForm({cartId}:{cartId:string}) {
  let[isOnline,setisOnline]=useState(true)
  //////////
 async function handelPay(shippingAddress:formInterface,cartId:string){
    const resp= await  formDataUser(cartId,shippingAddress)
    console.log(resp)
   if(resp.status=='success'){
  toast.success(resp.status)
  window.location.href='/'
    
   }
   else{
    toast.error('errrrro')

   }
   ///////

   ////////

 }
  let[load,setload]=useState(false)
///
    async function Pay_Online(shippingAddress:formInterface,cartId:string){
    const resp= await  payOnline(cartId,shippingAddress)
    console.log(resp)
    if(resp.status=='success'){

  window.location.href=resp.session.url


    
   }
   else{
    toast.error('errrrro')

   }

  

 }

  const form =useForm({
    defaultValues:{
     
      details: '',
      phone: '',
      city: ''
     
    
    },




  })

  async function datauser(values:formInterface){
    console.log(values)
  
    const shippingAddress={
        ...values
    }
    if(isOnline){
    Pay_Online(shippingAddress,cartId)

    }else{
    handelPay(shippingAddress,cartId)
    }

   

  }

  return (<>
  
  <form onSubmit={form.handleSubmit(datauser)} className='bg-green-100 rounded-2xl p-20' >

     <p className='text-blue-500 font-bold text-4xl text-center'>login </p>
  <div className='w-5/6 mx-auto'>
    <Controller
  name="details"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>details</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="text"
        placeholder='enter your details'
        aria-invalid={fieldState.invalid}
      />

    </Field>
  )}
/>
  </div>

  <div className='w-5/6 mx-auto'>
    <Controller
  name="phone"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>phone</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="text"
        placeholder='enter your phone'
        aria-invalid={fieldState.invalid}
      />
      
    </Field>
  )}
/>
  </div>


   <div className='w-5/6 mx-auto'>
    <Controller
  name="city"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>city</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="text"
        placeholder='enter your city'
        aria-invalid={fieldState.invalid}
      />
      
    </Field>
  )}
/>
  </div>

 

 

  
<div className="text-center">
   <button onClick={()=>{setisOnline(false)}} disabled={load} type='submit' className='bg-blue-400 h-10 w-1/3  mt-7 rounded-2xl shadow-2xl'>
   {load ?<div className='flex justify-center items-center '>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 animate-spin ">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
</svg> 

   </div> :"buy cash"
}
    </button>


</div>
<div className="text-center">
   <button onClick={()=>{setisOnline(true)}} disabled={load} type='submit' className='bg-blue-400 h-10 w-1/3  mt-7 rounded-2xl shadow-2xl'>
   {load ?<div className='flex justify-center items-center '>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 animate-spin ">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
</svg> 

   </div> :"buy online"
}
    </button>


</div>

  </form>
  
  </>
   
  )
}
