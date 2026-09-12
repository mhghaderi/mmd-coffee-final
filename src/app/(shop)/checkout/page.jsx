"use client";

import { useState } from "react";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";

export default function CheckoutPage() {
    const { cart, getTotalPrice, clearCart } = useCartStore();
    const [isSuccess, setIsSuccess] = useState(false);
    const [orderId, setOrderId] = useState(null);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        address: "",
        postalCode: "",
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSimulatedPayment = (e) => {
        e.preventDefault();
        if (cart.length === 0) return;

        setLoading(true);

        setTimeout(() => {
            const generatedOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
            setOrderId(generatedOrderId);
            setIsSuccess(true);
            clearCart();
            setLoading(false);
        }, 1200);
    };

    if (isSuccess) {
        return (
            <div className="max-w-xl mx-auto my-12 p-8 bg-zinc-900 border border-zinc-800 rounded-2xl text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
                    ✓
                </div>
                <h2 className="text-2xl font-bold text-white">
                    پرداخت و ثبت سفارش با موفقیت انجام شد
                </h2>
                <p className="text-zinc-400 text-sm">
                    کد پیگیری سفارش شما:{" "}
                    <span className="text-emerald-400 font-mono font-bold">{orderId}</span>
                </p>
                <p className="text-zinc-500 text-xs">
                    سفارش شما در حال پردازش است و به‌زودی ارسال خواهد شد.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                    <Link
                        href="/dashboard"
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-medium transition"
                    >
                        مشاهده در داشبورد
                    </Link>
                    <Link
                        href="/"
                        className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-sm font-medium transition"
                    >
                        بازگشت به فروشگاه
                    </Link>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="max-w-md mx-auto my-16 text-center space-y-4">
                <h2 className="text-xl font-bold text-white">سبد خرید شما خالی است</h2>
                <Link href="/" className="inline-block text-sm text-emerald-400 hover:underline">
                    بازگشت به لیست محصولات
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto my-8 p-4 grid md:grid-cols-2 gap-8">
            {/* فرم اطلاعات تحویل */}
            <form
                onSubmit={handleSimulatedPayment}
                className="space-y-4 bg-zinc-900 p-6 border border-zinc-800 rounded-2xl"
            >
                <h2 className="text-lg font-bold text-white mb-4">اطلاعات تحویل و گیرنده</h2>
                <div>
                    <label className="block text-xs text-zinc-400 mb-1">نام و نام خانوادگی</label>
                    <input
                        required
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                </div>
                <div>
                    <label className="block text-xs text-zinc-400 mb-1">شماره تماس</label>
                    <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                </div>
                <div>
                    <label className="block text-xs text-zinc-400 mb-1">آدرس کامل</label>
                    <textarea
                        required
                        name="address"
                        rows={3}
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                </div>
                <div>
                    <label className="block text-xs text-zinc-400 mb-1">کد پستی</label>
                    <input
                        required
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-4 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-sm font-bold transition"
                >
                    {loading ? "در حال ثبت سفارش..." : "تکمیل و پرداخت آزمایشی"}
                </button>
            </form>

            {/* خلاصه سفارش */}
            <div className="bg-zinc-900 p-6 border border-zinc-800 rounded-2xl h-fit space-y-4">
                <h2 className="text-lg font-bold text-white mb-4">خلاصه سبد خرید</h2>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center text-sm border-b border-zinc-800 pb-2"
                        >
                            <div>
                                <p className="text-white font-medium">{item.title}</p>
                                <p className="text-xs text-zinc-500">{item.quantity} عدد</p>
                            </div>
                            <p className="text-zinc-300 font-mono">
                                {(item.price * item.quantity).toLocaleString()} تومان
                            </p>
                        </div>
                    ))}
                </div>
                <div className="pt-4 border-t border-zinc-800 flex justify-between items-center text-base font-bold text-white">
                    <span>مبلغ قابل پرداخت:</span>
                    <span className="text-emerald-400 font-mono">
                        {getTotalPrice().toLocaleString()} تومان
                    </span>
                </div>
            </div>
        </div>
    );
}
