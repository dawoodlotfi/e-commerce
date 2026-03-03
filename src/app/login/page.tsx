'use client'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import * as zod from "zod"
import { schemaLogin } from '../signin/zodVal'
import { signIn } from 'next-auth/react'
import toast from 'react-hot-toast'
import { useSearchParams } from 'next/navigation'
export default function page() {
  const serachparams =useSearchParams()
  const callbacck=serachparams.get('callbackUrl')
  let[load,setload]=useState(false)

  const form =useForm({
    defaultValues:{
      email:'',
      password:"",
    
    },


    resolver:zodResolver(schemaLogin)


  })

  async function datauser(values:zod.infer<typeof schemaLogin>){
    console.log(values)
    setload(true)
   const resp = await signIn(
      'credentials',{
        email:values.email,
        password:values.password,
        callbackUrl:callbacck ?? '/',
        redirect:false
      }

    )
    if(resp?.ok){
        toast.success('Successfully login!');
        window.location.href=resp.url ||'/'


    }else{
    toast.error('invalid email or password')

    }
    setload(false)

  }

  return (<>
  
  <form onSubmit={form.handleSubmit(datauser)} className='bg-green-100 rounded-2xl p-20' >

     <p className='text-blue-500 font-bold text-4xl text-center'>login </p>
  <div className='w-5/6 mx-auto'>
    <Controller
  name="email"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>email</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="email"
        placeholder='enter your email'
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
  </div>

  <div className='w-5/6 mx-auto'>
    <Controller
  name="password"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>password</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="password"
        placeholder='enter your password'
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
  </div>

 

 

  
<div className="text-center">
   <button disabled={load} type='submit' className='bg-blue-400 h-10 w-1/3  mt-7 rounded-2xl shadow-2xl'>
   {load ?<div className='flex justify-center items-center '>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 animate-spin ">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
</svg> 

   </div> :"submit"
}
    </button>


</div>

  </form>
  
  </>
   
  )
}
