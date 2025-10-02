'use client'
import Image from 'next/image';
import Link from 'next/link';
import MenuImage from '../../public/menu.svg'
import FoomImage from '../../public/foom.svg'
import SearchImage from '../../public/search.svg'
import PersonImage from '../../public/person2.svg'
import {useRouter} from 'next/navigation'

export default function Navbar(){
    return(
        <nav className="bg-white font-noto h-25 w-full flex flex-row gap-10 px-20 py-5 items-center justify-between text-black border-b-1 border-gray-200">
          <Link href="/" className="">
            <Image src={FoomImage} height={28} width={90} alt="logo foom"/>
          </Link>
        <div id="nav-mid" className="w-fit h-full text-l font-semibold flex flex-row items-center gap-10">
          <Link href="/" className="hover:underline active:bg-black active:text-white transition ">HOME</Link>
          <Link href="/about-us" className="hover:underline active:bg-black active:text-white transition ">ABOUT US</Link>
          <Link href="/products" className="hover:underline active:bg-black active:text-white transition ">PRODUCTS</Link>
          <Link href="/teams" className="hover:underline active:bg-black active:text-white transition ">TEAMS</Link>
          <Link href="/blog" className="hover:underline active:bg-black active:text-white transition ">BLOG</Link>
          <Link href="/create-blog" className="hover:underline active:bg-black active:text-white transition ">CREATE BLOG</Link>
        </div>
        <div id="nav-end" className="flex justiy-center items-center h-8 gap-10 w-30">
          <button className="justiy-center items-center h-8 w-8 hover:scale-110 transition">
            <Image src={SearchImage}  height={28} width={38} className="w-full h-full" alt="search button"/>
          </button>
          <Link
          className="justiy-center items-center h-8 w-8 hover:scale-110 transition"
          href="/sign-in"
          >
            <Image src={PersonImage} height={28} width={38} className="w-full h-full" alt="search button"></Image>
          </Link>
        </div>
      </nav>
    )
}