'use client'
import { useEffect,useState } from 'react';

export default function Teams(){
    const [users,setUsers] = useState([])
    useEffect(()=>{
        async function fetchUser(){
            const roles = [
            "Brand Ambassador",
            "Marketing Specialist",
            "Content Creator",
            "Product Designer",
            "Community Manager",
            "Event Coordinator"
            ];

            const bios = [
            "Always spreading the vibe of FOOM to the community.",
            "Focused on bringing fresh campaigns and creative marketing ideas.",
            "Passionate about crafting engaging content for the FOOM lifestyle.",
            "Dedicated to designing products that match both style and function.",
            "Building strong connections with FOOM enthusiasts everywhere.",
            "Making every FOOM event unforgettable and full of energy."
            ];
            const response = await fetch("https://randomuser.me/api?results=6",{method:"GET"});
            const data = await response.json();
            setUsers(data.results.map((user:{name:{first:string,last:string,},picture:{large:string},location:{country:string}},index:number)=>{
                return {
                    name: `${user.name.first} ${user.name.last}`,
                    photo: user.picture.large,
                    country: user.location.country,
                    role: roles[index],
                    bio: bios[index],
                    objectId: index,
                }
            }))
            }
            fetchUser();     
        },[]);
    
    return (
        <main className="flex flex-col bg-white min-h-screen w-full text-black font-noto">
            
            <div className="w-full h-40 flex justify-center items-center border-b-1 border-gray-200">
                <p className="text-4xl text-black/70">Teams</p>
            </div>
            <div className="bg-slate-100 w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-10 p-10 px-10 lg:px-40">
                {users.map((user:{objectId:string,photo:string,name:string,role:string,bio:string})=>
                    <div key={user.objectId} className=" bg-white h-100 flex flex-col gap-5 items-center p-4 justify-center rounded-md shadow hover:scale-105 transition">
                        <img src={user.photo} className="rounded-full shadow-xl"></img>
                        <p className="font-medium text-2xl tracking-wide">{user.name}</p>
                        <p className="rounded bg-slate-100/70 px-5 py-0.5 font-extralight">{user.role}</p>
                        <p className="text-center text-sm font-light text-black/70 tracking-wide">{user.bio}</p>
                    </div>
                )}
                
                
    
            </div>
        </main>
        
    )
}