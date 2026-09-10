import { NextResponse } from "next/server";
import { registerUser } from "@/services/userService";

export async function POST(request) {
    try {
        const { name, email, password } = await request.json();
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
