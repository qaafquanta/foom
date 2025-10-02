'use client';
import {useState} from 'react';
import { useBlogStore } from '@/store/blogStore';
import  Navbar  from "@/components/navbar"
// import { fetchArticle } from '../../../lib/get-articles';

export default function CreateBlog(){
    // const addArticle = useBlogStore((state)=>state.addArticle)
    const [form,setForm]= useState({title:'',author:'',content:''})
    console.log(form.content)
    return(
        <main className="w-full h-screen bg-white text-black font-noto">
            
            <div className="w-full h-25 flex justify-center items-center border-b-1 border-gray-200">
                <p className="text-4xl text-black/70">Create Blog</p>
            </div>
            <form 
            className="w-full h-full flex flex-col items-center gap-5 pt-10 bg-slate-100"
            onSubmit={async(e)=>{
                try{
                    e.preventDefault();
                    fetch("https://eternaltop-us.backendless.app/api/data/blog",
                    {   method: "POST",
                        headers: {"content-type":"application/json"},
                        body: JSON.stringify({
                            title:form.title,author:form.author,content:form.content
                        })
                })
                alert('Article berhasil di submit')
                setForm({title:'',author:'',content:''})
                }catch{
                alert('Article gagal di submit')  
                }
                
            }}
            >
                
                <input 
                className="w-100 h-10 shadow bg-white p-5 placeholder:opacity-50"
                type="text"
                name="title"
                placeholder="Input title here.."
                value={form.title}
                onChange={(e)=>setForm({...form,title:e.target.value})}
                >
                </input>
                <input 
                className="w-100 h-10 shadow bg-white p-5 placeholder:opacity-50"
                type="text"
                name="author"
                placeholder="Input author name here..."
                value={form.author}
                onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})}
                >
                </input>
                <textarea
                className="w-200 h-100 shadow bg-white p-5 placeholder:opacity-50"
                name="content"
                placeholder="Input content here..."
                value={form.content}
                onChange={(e)=>setForm({...form,content:e.target.value})}
                >

                </textarea>
                <button
                className="text-[#141414] bg-white  text-sm font-normal tracking-[5px] rounded h-10 w-50 shadow hover:scale-110 transition"
                type="submit"
                >
                    SUBMIT
                </button>
            </form>
            
            
        </main>
        
    )
}