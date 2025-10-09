import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export default auth((request)=>{
    const{nextUrl}= request;

    if (!request.auth && !request.nextUrl.pathname.startsWith("/api/auth/signin")){
        const callbackUrl = nextUrl.pathname;
        const signInUrl = new URL("/api/auth/signin",request.url)
        signInUrl.searchParams.set("callbackUrl",callbackUrl)
        return NextResponse.redirect(signInUrl)
    }else{
        return NextResponse.next();
    }
});

export const config = {
    matcher: ["/create-blog"]
}