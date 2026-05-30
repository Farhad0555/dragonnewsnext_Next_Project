import { NextResponse } from 'next/server'
export { auth as middleware } from "@/lib/auth";
import { headers } from "next/headers"

// This function can be marked `async` if using `await` inside
export async function proxy(request) {
     const session = await auth.api.getSession({
        headers: await headers()
    })
    console.log(session);
    if (session) { return NextResponse.next(); }
    else {
        return NextResponse.redirect(new URL('/login', request.url));
    }

}

export const config = {
    matcher: ["/career" , "/about","/news"],
}