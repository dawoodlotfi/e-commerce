'use client'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { schema } from './zodVal'
import * as zod from "zod"

import { apiSigin } from './api'
export default function page() {

  const form =useForm({
    defaultValues:{
      name:'',
      email:'',
      password:"",
      rePassword:'',
      phone:'',
    },


    resolver:zodResolver(schema)


  })

  async function datauser(values:zod.infer<typeof schema>){
    let resp=await apiSigin(values)
    console.log(resp)
  }

  return (<>
  
  <form onSubmit={form.handleSubmit(datauser)} className='bg-green-100 rounded-2xl p-20' >
  <div className='w-5/6 mx-auto'>
    <Controller
  name="name"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>name</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="text"
        placeholder='enter your name'
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
  </div>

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

  <div className='w-5/6 mx-auto'>
    <Controller
  name="rePassword"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>rePassword</FieldLabel>
      <Input
      className='bg-white'
        {...field}
        id={field.name}
        type="password"
        placeholder='enter your rePassword'
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
        type="number"
        placeholder='enter your phone'
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
  </div>

  

<div className='text-center'>
   <button type='submit' className='bg-blue-400 h-10 w-1/3  mt-7 rounded-2xl shadow-2xl'> submit</button>


</div>
  </form>
  
  </>
   
  )
}
