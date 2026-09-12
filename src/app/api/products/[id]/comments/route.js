import { NextResponse } from "next/server";
import { createComment, getProductComments } from "@/services/commentService";
import { verifyToken } from "@/lib/auth";

export async function GET({ params }) {
    try {
        const { id: productId } = await params;
        const comments = await getProductComments(productId);

        return NextResponse.json({ success: true, data: comments }, { status: 200 });
    } catch (e) {
        return NextResponse.json(
            {
                success: false,
                message: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
            },
            { status: 500 },
        );
    }
}

export async function POST(request, { params }) {
    try {
        const { id: productId } = await params;

        const token = request.cookies.get("token")?.value;
        const decoded = verifyToken(token);

        if (!decoded) {
            return NextResponse.json(
                { success: false, message: "جهت ثبت نظر باید وارد حساب کاربری شوید" },
                { status: 401 },
            );
        }

        const { title, text, rating, isRecommended } = await request.json();

        if (!title || !text || !rating) {
            return NextResponse.json(
                { success: false, message: "لطفاً عنوان، متن و امتیاز را وارد کنید" },
                { status: 400 },
            );
        }

        const newComment = await createComment({
            userId: decoded.id,
            productId,
            title,
            text,
            rating,
            isRecommended,
        });

        return NextResponse.json(
            {
                success: true,
                message: "نظر شما با موفقیت ثبت و امتیاز محصول به‌روزرسانی شد",
                data: newComment,
            },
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