'use client'

import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { Droptown } from './Droptown'
import { useQuery } from '@tanstack/react-query'
import { loginCartInterface } from '../_card/logincartintaerface'

export default function Navbar() {
  const{data:dataItem ,isLoading ,isError}=useQuery<loginCartInterface>({
    queryKey:['get_cart'],
    queryFn:async()=>{
      const rep =await fetch('/api/cart')
      const payload= await rep.json();
      
      return payload
    }

  })
  const {status , data:userData} = useSession()
  console.log(status)
  console.log(userData)
  let path =usePathname()
  function logout(){
   signOut({
    callbackUrl:"/login"
   })
  }
  
  return (<>
<nav className='flex justify-evenly items-center bg-green-100 h-15  w-full'>
  <div className='flex justify-center items-center'>
    <p className='text-3xl ms-8'> commerce app</p>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-9 font-bold">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg>
    </div>

  <div>
    <ul className='flex justify-around gap-5'>
      <li><Link href={'/gallery'}> Gallery</Link></li>
      <li><Link href={'/prouduct'}> producats</Link></li>
      <li><Link href={'/about'}> about</Link></li>
    </ul>
  </div>
  {status =='authenticated'? <div>
       <ul className='flex justify-around items-center gap-5'>
      <li>HI ,{userData?.user?.name} </li>
      <Link href={'/cart'}> 
         <div className='flex flex-col  justify-center items-center'>
          {dataItem?.numOfCartItems > 0 ? <span className='rounded-b-full text-black text-center'>{dataItem?.numOfCartItems}</span>
:null}
   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg>

        </div> 
         </Link>
      <Droptown logout={logout}/>
     
    </ul>

  </div>:
   <div>
       <ul className='flex justify-around gap-5'>
      <li><Link href={'/signin'}> signin</Link></li>
      <li><Link href={'/login'}> login</Link></li>
    </ul>

  </div>
   }

</nav>
    </>
  )
}
