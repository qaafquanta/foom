'use server'
import Image from 'next/image';
import Link from 'next/link';
import MenuImage from '../../public/menu.svg'
import FoomImage from '../../public/foom.svg'
import SearchImage from '../../public/search.svg'
import PersonImage from '../../public/person2.svg'
import {SignOut} from './sign-out'
import {auth} from '@/auth'

// import {useRouter} from 'next/navigation'

export default async function Navbar(){
  const session = await auth()
    return(
        <nav className=" bg-white font-noto h-15 lg:h-25 w-full flex flex-row gap-2 lg:gap-10 px-2 lg:px-20 py-2 lg:py-5 items-center justify-between text-black border-b-1 border-gray-200">
          <Link href="/" className="">
            <Image src={FoomImage} height={28} width={90} alt="logo foom" className="scale-50 lg:scale-100"/>
          </Link>
          <div id="nav-mid" className="w-fit h-full text-[8px] lg:text-[15px] font-semibold flex flex-row items-center gap-2 lg:gap-10">
            <Link href="/" className="hover:underline active:bg-black active:text-white transition ">HOME</Link>
            <Link href="/about-us" className="hover:underline active:bg-black active:text-white transition ">ABOUT US</Link>
            <Link href="/products" className="hover:underline active:bg-black active:text-white transition ">PRODUCTS</Link>
            <Link href="/teams" className="hover:underline active:bg-black active:text-white transition ">TEAMS</Link>
            <Link href="/blog" className="hover:underline active:bg-black active:text-white transition ">BLOG</Link>
            <Link href="/create-blog" className="hover:underline active:bg-black active:text-white transition ">CREATE BLOG</Link>
          </div>
          <div id="nav-end" className="flex justiy-center items-center h-8 gap-5 w-40 scale-50 lg:scale-100">
            {session?
            <>
            <img src={session.user?.image} className="w-8 h-8 rounded-full " alt="search button"></img>
            <SignOut/>
            </>
            
            :
            <Link
            className="flex justiy-center items-center hover:underline transition"
            href="/sign-in"
            >
              <Image src={PersonImage} height={28} width={38} className="w-8 h-8 hover:scale-110 transition" alt="search button"></Image>
              <p className="px-3 py-1 bg-white hover:underline rounded-md text-black font-semibold">Sign In</p>
            </Link>
            }
            
            
          </div>
      </nav>
    )
}