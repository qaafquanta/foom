import { signIn } from "@/auth"
import Image from 'next/image'
 
export default function SignIn() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
      className="w-full"
    >
    <button type="submit" className="border-black/20 border-[1px] w-full px-5 h-12 bg-white hover:bg-black/5 hover:border-black/50 rounded-md text-black text-sm font-medium flex items-center justify-between">
        <p>Sign in with Google</p>
        <Image src="google.svg" height={25} width={25} alt="google"></Image>
    </button>
    </form>
  )
} 