import { NextResponse } from "next/server";
import { createTicket, getAllTickets, getUserTickets } from "@/services/ticketService";
import { verifyToken } from "@/lib/auth";

export async function GET(request) {
    try {
        const token = request.cookies.get("token")?.value;
        const decoded = await verifyToken(token);

        if (!decoded) {
            return NextResponse.json(
                { success: false, message: "جهت مشاهده تیکت ها باید وارد شوید." },
                { status: 401 },
            );
        }

        let tickets = [];

        if (decoded.role === "ADMIN") {
            tickets = await getAllTickets();
        } else {
            tickets = await getUserTickets(decoded.id);
        }

        return NextResponse.json(
            {
                success: true,
                data: tickets,
            },
            { status: 200 },
        );
    } catch (e) {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در دریافت تیکت ها",
                error: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
            },
            { status: 500 },
        );
    }
}

export async function POST(request) {
    try {
        const token = request.cookies.get("token")?.value;
        const decoded = await verifyToken(token);

        if (!decoded) {
            return NextResponse.json(
                { success: false, message: "جهت ثبت تیکت باید وارد شوید" },
                { status: 401 },
            );
        }

        const { title, department, priority, message } = await request.json();

        if (!title || !message) {
            return NextResponse.json(
                { success: false, message: "عنوان و متن تیکت الزامی است" },
                { status: 400 },
            );
        }

        const newTicket = await createTicket({
            userId: decoded.id,
            title,
            department,
            priority,
            message,
        });

        return NextResponse.json(
            {
                success: true,
                message: "تیکت با موفقیت ثبت شد",
                data: newTicket,
            },
            { status: 201 },
        );
    } catch (e) {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در ارسال اطلاعات",
                error: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
            },
            { status: 500 },
        );
    }
}
