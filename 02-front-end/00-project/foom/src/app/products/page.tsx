'use client'
import Product from '@/components/product';
import {useEffect, useState} from 'react';
import type { ProductType } from '@/components/product';
export default function Products(){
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

    return(
        <main className="bg-white h-screen w-full flex flex-col text-black font-noto">
           
            <div id="products" className="w-full bg-gray-100 flex flex-col pt-15 pb-5 px-10 lg:px-50">
                <p className="text-3xl ">Products</p>
                    <div id="container-card" className=" -ml-20 lg:-ml-0 scale-50 lg:scale-100 w-full flex flex-row lg:py-10 gap-5">
                    {
                        products.map((curr:ProductType)=>{return(
                            <div key={curr.objectId}>
                                <Product x={curr}/>
                            </div>
                        
                        
                        )})
                    }
                    </div>
            </div>
        </main>
    )
}