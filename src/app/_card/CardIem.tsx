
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
import { ProducatIter } from "./type"
import Link from "next/link"
import Image from "next/image"
import ButtonCart from "../_cart/ButtonCart"
export default function CardIem({elem}:{elem:ProducatIter}) {
  return (<>
  <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 mx-auto ">
     <Card className="relative mx-auto w-full max-w-sm pt-0 m-3">
      <div className="absolute " />
      <Link href={`/proddetalis/${elem._id}`}>
        <Image
        src={elem.imageCover}
        alt={elem.title}
        height={100}
        width={200} 
        className="relative z-20 aspect-video w-full "
      />
        <CardHeader>
        <CardAction>
          <Badge variant="secondary">{elem.brand.name}</Badge>
        </CardAction>
        <CardTitle>{elem.title.split(' ').slice(0,3).join(' ') }</CardTitle>
        <CardDescription>
         <div className="flex flex-col">
          <span>{elem.price} EGP</span>
          <span className="flex items-center ">{elem.ratingsAverage}<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 text-yellow-400">
  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
</svg>
</span>
         </div>
        </CardDescription>
      </CardHeader>
      </Link>
   
    
          <ButtonCart productId={elem._id}/>
      
    </Card>
  </div>
  </>
  
  )
}
