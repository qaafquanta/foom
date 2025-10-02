'use client'
import Navbar from '@/components/navbar';

export default function Blog(){
    return (
        <main className="flex flex-col bg-white h-screen w-full text-black font-noto">
            <Navbar/>
            <div className="w-full h-40 flex justify-center items-center border-b-1 border-gray-200">
                <p className="text-4xl text-black/70">Artikel</p>
            </div>
            <div className="bg-slate-100 w-full h-full grid grid-cols-3 gap-5 p-10 px-40">
                <div className="bg-red-500 h-50 flex flex-col gap-3 items-start p-4 justify-center rounded-md shadow hover:scale-105 transition">
                </div>
                
            </div>
        </main>
        
    )
}