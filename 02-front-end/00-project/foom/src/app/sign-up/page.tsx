export default function SignUp(){
    return (
        <main className="flex h-screen w-full bg-slate-100 justify-center font-noto text-black">
            <div className="flex flex-col justify-center items-start w-1/4 h-2/3 bg-white shadow mt-20 rounded-xl p-8 gap-10">
                <p className="font-normal text-3xl">Sign Up</p>
                <div className="text-sm font-light opacity-60">Already have account?  <a href="/sign-in"className="hover:underline text-sky-500">Sign In</a></div>
                <form className="flex flex-col w-full gap-5">
                    <input
                    placeholder="Username"
                    className="rounded w-full border h-10 border-black/20 hover:border-black/10 p-3 placeholder:font-light placeholder:text-sm transition"
                    ></input>
                    <input
                    placeholder="Email"
                    className="rounded w-full border h-10 border-black/20 hover:border-black/10 p-3 placeholder:font-light placeholder:text-sm transition"
                    ></input>
                    <input
                    placeholder="Password"
                    className="rounded w-full border h-10 border-black/20 hover:border-black/10 p-3 placeholder:font-light placeholder:text-sm transition"
                    ></input>
                    <input
                    placeholder="Confirm Password"
                    className="rounded w-full border h-10 border-black/20 hover:border-black/10 p-3 placeholder:font-light placeholder:text-sm transition"
                    ></input>
                    <button
                    className="rounded w-full h-10 bg-sky-500/60 text-white tracking-[5px] font-normal text-xs mt-8 hover:bg-sky-500/90 transition"
                    >SIGN IN</button>
                </form>
            </div>
        </main>
    )
}