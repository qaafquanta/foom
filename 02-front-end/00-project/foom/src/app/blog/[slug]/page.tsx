'use client'
import {useBlogStore} from '@/store/blogStore';
import Navbar from '@/components/navbar'

export default function BlogDetail({ params }: { params: { slug: string } }){
    
    const articles = useBlogStore((state)=>state.articles)
    const slug = params.slug
    const article = articles.find((a)=>a.slug==slug)
    return(
    <main className="h-screen w-full bg-white text-black">
      
        <h1 className=" font-semibold text-2xl">{article?.title}</h1>
        <p className="">{article?.content}</p>
    </main>
    )
}