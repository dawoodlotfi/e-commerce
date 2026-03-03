import { ProducatIter } from '@/app/_card/type';
import ButtonCart from '@/app/_cart/ButtonCart';
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';


type myprops={
    params:{
        id:string
    }
}
export default async function ProductDetalis(props:myprops) {
    let {id}= await props.params;
    
    let resp =await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    let {data:singleitem}:{data:ProducatIter} = await resp.json()
    console.log(singleitem)
  return (<>
  <div className="flex items-center justify-center ">
    <div className='w-full md:w-1/2'>
    <div>
      <Image
       className='w-full' 
       src={singleitem.imageCover}
        alt={singleitem.title}
        height={50}
        width={100}
        quality={100} />
    </div>

    </div>
    <div className='w-full md:w-1/2'>
     <Card className="relative mx-auto w-full pt-0 m-3 ">
      <div className="absolute " />
      
        <CardHeader>
        <CardAction>
          <Badge variant="secondary">{singleitem.brand.name}</Badge>
        </CardAction>
        <CardTitle>{singleitem.title.split(' ').slice(0,3).join(' ') }</CardTitle>
        <CardDescription>
         <div className="flex flex-col">
          <span>{singleitem.price} EGP</span>
          <span className="flex items-center ">{singleitem.ratingsAverage}<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 text-yellow-400">
  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
</svg>
</span>
         </div>
        </CardDescription>
      </CardHeader>
      
   
    <ButtonCart productId={singleitem._id}/>
    </Card>

    </div>

  </div>
  
  
  </>
  )
}
