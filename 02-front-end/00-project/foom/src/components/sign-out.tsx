import { signOut } from "@/auth"
 
export function SignOut() {
  return (
    <form
      action={async () => {
        "use server"
        await signOut()
      }}
    >
      <button type="submit" className="px-3 py-1 bg-white hover:underline rounded-md text-black font-semibold">Sign Out</button>
    </form>
  )
}