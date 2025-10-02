'use client'

import Navbar from '@/components/navbar';
import Product from '@/components/product';
import {useEffect, useState} from 'react';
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
           
            <div id="products" className="w-full bg-gray-100 flex flex-col pt-15 pb-5 px-50">
                <p className="text-3xl ">Products</p>
                    <div id="container-card" className="w-full flex flex-row py-10 gap-5">
                    {
                        products.map((curr:object)=>{return(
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