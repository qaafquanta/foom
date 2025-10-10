'use client'
import { useEffect,useState } from 'react';
import { useBlogStore } from '@/store/blogStore';
import Link from 'next/link';

export default function Blog(){
    const setArticleZ = useBlogStore((state)=>state.setArticles)
    const titleToSlug=(title1:string)=>{return title1.split("").map((a)=>a.toLowerCase()).filter((a)=>/^[A-Za-z ]+$/.test(a)).join("").split(" ").join("-")}
    // const articles = useBlogStore((state)=>state.articles)
    const [articles,setArticles] = useState([])
    useEffect(()=>{
        async function fetchArticle(){
            const response = await fetch("https://eternaltop-us.backendless.app/api/data/blog",{method:"GET"});
            const data = await response.json();
            const data2 = await data.map((a:{slug:string,title:string})=>{return{...a,slug:titleToSlug(a.title)}});
            setArticles(data2);
            setArticleZ(data2);
            }
            fetchArticle();     
        },[]);

    const formatDate = (ms:number) => {
        const date = new Date(ms);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };
    
    return (
        <main className="flex flex-col bg-white h-screen w-full text-black font-noto">
            
            <div className="w-full h-40 flex justify-center items-center border-b-1 border-gray-200">
                <p className="text-4xl text-black/70">Artikel</p>
            </div>
            <div className="bg-slate-100 w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-5 p-10 px-10 lg:px-40">
                {articles.map((article:{slug:string,objectId:string,created:number,title:string,author:string})=>
                    <Link href={`/blog/${article.slug}`} key={article.objectId} className="bg-white h-50 flex flex-col gap-3 items-start p-4 justify-center rounded-md shadow hover:scale-105 transition">
                    <p className="font-light text-black/50 text-sm">{
                        formatDate(article.created)
                    }</p>
                    <p className="text-xl font-light">{article.title}</p>
                    <p className="font text-black/50 text-sm">{article.author}</p>
                </Link>
                )}
                
                
    
            </div>
        </main>
        
    )
}