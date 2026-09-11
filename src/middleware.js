import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET;

export const middleware = async (request) => {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get("token")?.value;
    let user = null;

    if (token) {
        try {
            const secret = new TextEncoder().encode(JWT_SECRET);
            const { payload } = await jwtVerify(token, secret);
            user = payload;
        } catch (e) {
            user = null;
        }
    }

    if (pathname.startsWith("/admin")) {
        if (!user || user.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    if (pathname.startsWith("/user")) {
        if (!user) {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    if ((pathname === "/login" || pathname === "/register") && user) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
};

export const config = {
    matcher: ["/admin/:path*", "/user/:path*", "/login", "/register"],
};
