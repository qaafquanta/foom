
import Signin from '@/components/sign-in'
export default function SignIn(){
    return (
        <main className="flex h-screen w-full bg-slate-100 justify-center font-noto text-black">
            <div className="flex flex-col justify-center items-start w-1/4 h-fit bg-white shadow mt-20 rounded-xl px-8 py-20 gap-10">
                <p className="font-normal text-3xl text-justify">Sign In</p>
                <div className="flex justify-center h-12 w-full">
                    <Signin/>
                </div>
                
            </div>
        </main>
    )
}