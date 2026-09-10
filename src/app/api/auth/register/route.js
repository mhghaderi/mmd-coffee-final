import { NextResponse } from "next/server";
import { registerUser } from "@/services/userService";

export async function POST(request) {
    try {
        const { name, email, password } = await request.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "لطفا تمامی فیلد ها را وارد کنید",
                },
                { status: 400 },
            );
        }

        if (password.length < 6) {
            return NextResponse.json(
                { success: false, message: "رمز عبور باید بیشتر از 6 حرف باشد" },
                { status: 400 },
            );
        }

        const newUser = await registerUser({ name, email, password });

        return NextResponse.json(
            { success: true, message: "ثبت نام با موفقیت انجام شد :)", data: newUser },
            { status: 201 },
        );
    } catch (e) {
        return NextResponse.json(
            {
                success: false,
                message: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
            },
            { status: 400 },
        );
    }
}
