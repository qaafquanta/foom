'use client'
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar"
import Product from "@/components/product"
import { useEffect, useState } from 'react'


//<h1 className="w-fit font-montserrat font-semibold text-9xl bg-gradient-to-br from-emerald-600/0 via-emerald-500 to-emerald-600/0 bg-clip-text text-transparent"
   //   >Im Queen</h1>

//<img src="//foom.id/cdn/shop/files/Mobile_ID_8f5ce7e2-938f-4e77-a75d-baa25c79825c.png?v=1756096895&width=1100"/>
// Home, About Us, Services, Teams, Blog List, and Create Blog.

export default function Home() {
const [products,setProducts] = useState([])
  useEffect(()=>{
    async function fetchProducts(){
            const response = await fetch("https://eternaltop-us.backendless.app/api/data/foom-products",{
          method: "GET",
        });
          const data = await response.json()
          setProducts(data)
    }
    fetchProducts()
  },[])
  

  const review = function(key:any){
    return(
          <div id="card" key={key} className="h-60 lg:h-120 w-70 bg-white rounded-md overflow-hidden shadow-xl hover:scale-105 transition-all">
            <img src="https://cdn.shopify.com/s/files/1/0274/4496/9506/files/Pod_Y_Square.png?v=1756265014" className="w-full"/>
            <div className="p-5 gap-3 flex flex-col">
              <div className="flex flex-row h-1/8 items-center gap-5">
                <div className="bg-sky-200 rounded-full h-9 w-9 flex justify-center items-center font-semibold">
                  <span>SB</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">SABILLAH bil</span>
                  <span className="text-xs font-thin">08/28/2025</span>
                </div>
              
              </div>
              <p>"wow"</p>
            </div>
            
          </div>
          )}

  return (
    <main className="min-h-screen w-full bg-white flex flex-col justify-start items-start font-noto text-black">
      
      <div id="hero">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="https://foom.id/cdn/shop/files/FOOM_ID_jadi_fe31cf68-b9f1-4874-9eaf-db3beb05dfbf.png?v=1755848954&amp;width=3840"
          />
          <img
            src="https://foom.id/cdn/shop/files/Mobile_ID_69f3cbbc-0177-43d3-9ee0-6c23c70e7850.png?v=1759738014&width=1100"
            alt="Banner"
            width={1080}
            height={720}
            className="w-full"
          />
        </picture>

      </div>
      <div id="overview" className="flex flex-col lg:flex-row px-5 lg:px-20 py-20 lg:py-30 gap-20 w-full justify-center items-center lg:items-start lg:justify-between h-fit">
        <div className=" lg:w-2/7 flex flex-col justify-center items-center lg:items-end gap-5">
          <Image src="foom.svg" height={80} width={180} alt="logo foom" className="scale-70 lg:scale-100" />
          <p className="font-medium text-md lg:text-xl">Forget Old Method of Smoking</p>
        </div>
        <div className="text-sm/7 lg:text-base/9 lg:w-5/7"><p>FOOM adalah perusahaan berbasis teknologi dan inovasi di Indonesia yang memiliki misi membantu perokok dewasa beralih dari rokok konvensional ke cara mengonsumsi nikotin yang lebih bertanggung jawab.
            <br/>
            FOOM bertekad untuk menyediakan produk rokok elektrik berkualitas terbaik dengan cita rasa lokal yang unik.
          </p>
        </div>
      </div>
      <div id="products-highlight" className="w-full bg-gray-100 flex flex-col pt-15 pb-5 px-5 lg:px-50">
        <p className="text-3xl ">Products Highlight</p>
        <div id="container-card" className="w-full flex flex-row py-10 gap-5">
          {
            products.map((curr:object,index)=>{return <Product key={index} x={curr}/>})
          }
        </div>
      </div>
      <div>
        <img src="https://foom.id/cdn/shop/files/frame_foom_now_eki_4.png?v=1756270164&width=3840"/>
      </div>
      <div id="testimonials" className="w-full flex flex-col pt-15 pb-5 px-5 lg:px-50">
        <p className="text-3xl ">See what our customers said</p>
        <div id="container-card" className="w-full flex flex-row py-10 gap-5">
          {review(1)}
          {review(2)}
          {review(3)}
        </div>
      </div>


    </main>
  );
}
