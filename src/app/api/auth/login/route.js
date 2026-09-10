import { loginUser } from "@/services/userService";
import { connect } from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const { email, password } = request.json();

        if (!email || !password) {
            return NextResponse.json(
                { success: false, massage: "لطفا ایمیل و رمز عبور را وارد کنید" },
                { status: 400 },
            );
        }

        const user = await loginUser({ email, password });

        return NextResponse.json({ success: true, massage: "ورود با موفقیت انجام شد :)" });
    } catch (e) {
        return NextResponse.json(
            { success: false, massage: "نام کاربری یا رمز عبور اشتباه است" },
            { status: 401 },
        );
    }
}
