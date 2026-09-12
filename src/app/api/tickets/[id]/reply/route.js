import { NextResponse } from "next/server";
import { addMessageToTicket } from "@/services/ticketService";
import { verifyToken } from "@/lib/auth";

export async function POST(request, { params }) {
    try {
        const { id: ticketId } = await params;

        const token = request.cookies.get("token")?.value;
        const decoded = verifyToken(token);

        if (!decoded) {
            return NextResponse.json(
                {
                    success: false,
                    message: "جهت ارسال پاسخ باید وارد شوید",
                },
                { status: 401 },
            );
        }

        const { message } = await request.json();

        if (!message || message.trim() === "") {
            return NextResponse.json(
                {
                    success: false,
                    message: "متن پیام نمیتواند خالی باشد",
                },
                { status: 400 },
            );
        }

        const updatedTicket = await addMessageToTicket({
            ticketId,
            senderId: decoded.id,
            message,
        });
        return NextResponse.json(
            {
                success: true,
                message: "پاسخ شما با موفقیت ثبت شد",
                data: updatedTicket,
            },
            { status: 200 },
        );
    } catch (e) {
        return NextResponse.json({
            success: false,
            message: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
        });
    }
}
