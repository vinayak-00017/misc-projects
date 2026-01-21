import { NextApiRequest } from "next";
import { NextResponse } from "next/server";


let requestCount = 0
export function middleware(req: NextApiRequest) {
    requestCount++;
    const res = NextResponse.next()
    console.log(requestCount)
    return res;
} 

export const config = {
    matcher: '/api/:path*'
}