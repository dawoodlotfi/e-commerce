import React from 'react'
import CheckOutForm from '../../_chec/checkout'

export default async  function CheckOut({params}:{params:{cartId:string}}) {
const cartId= await params
console.log(cartId.id)
  return (<>
  <CheckOutForm cartId={cartId.id}></CheckOutForm>
  </>
  )
}
