import { Button } from "@/components/ui/button"
import userImage from "../../assets/userImage.png"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import Link from "next/link"

export function Droptown({logout}:{logout:any}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Image 
        src={userImage}
        height={30}
        width={40}
        alt="user photo"
        
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40" align="start">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <li> <Link href={'/profile'}>Profile</Link> </li>
            </DropdownMenuItem>
         
        

         
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
       
            
        
        <DropdownMenuGroup>
          <DropdownMenuItem className="text-red-500 cursor-pointer" onClick={logout}>
            Log out
           
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
