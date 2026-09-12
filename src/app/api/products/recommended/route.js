import { verifyToken } from "@/lib/auth";
import { getRecommendedProducts } from "@/services/productService";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const token = request.cookies.get("token")?.value;
        const decoded = verifyToken(token);
        const userId = decoded ? decoded.id : null;

        const products = await getRecommendedProducts(userId);

        return NextResponse.json(
            {
                success: true,
                personalized: Boolean(userId),
                data: products,
            },
            { status: 200 },
        );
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
