import { NextResponse } from "next/server";
import { loginUser } from "@/services/userService";
import { generateToken } from "@/lib/auth";

export async function POST(request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { success: false, message: "لطفا ایمیل و رمز عبور را وارد کنید" },
                { status: 400 },
            );
        }

        const user = await loginUser({ email, password });

        const token = generateToken({
            id: user._id,
            role: user.role,
        });

        const response = NextResponse.json(
            {
                success: true,
                message: "ورود با موفقیت انجام شد",
                data: user,
            },
            { status: 200 },
        );

        response.cookies.set({
            name: "token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60,
            path: "/",
        });

        return response;
    } catch (e) {
        return NextResponse.json(
            { success: false, message: "نام کاربری یا رمز عبور اشتباه است" },
            { status: 401 },
        );
    }
}
