import { NextResponse } from "next/server";
import connectToDB from "@/lib/db";
import Product from "@/models/Product";
import { getAllProducts, createProduct } from "@/services/productService";

export async function GET() {
    try {
        const products = await getAllProducts();
        return NextResponse.json({ success: true, data: products }, { status: 200 });
    } catch (e) {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در دریافت محصولات",
                error: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
            },
            { status: 500 },
        );
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const newProduct = await createProduct(body);

        return NextResponse.json(
            {
                success: true,
                message: "محصول با موفقیت ایجاد شد",
                data: newProduct,
            },
            { status: 201 },
        );
    } catch (e) {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در ثبت اطلاعات",
                error: process.env.NODE_ENV === "development" ? e.message : "خطای داخلی سرور",
            },
            { status: 400 },
        );
    }
}
