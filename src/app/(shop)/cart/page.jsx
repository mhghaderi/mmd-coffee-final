"use client";

import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();

    if (cart.length === 0) {
        return (
            <div className="max-w-md mx-auto my-20 p-8 text-center bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
                <h2 className="text-xl font-bold text-white">سبد خرید شما خالی است</h2>
                <p className="text-zinc-400 text-sm">
                    محصولات مورد نظر خود را به سبد خرید اضافه کنید.
                </p>
                <Link
                    href="/"
                    className="inline-block px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-medium transition"
                >
                    مشاهده محصولات
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto my-8 p-4 grid lg:grid-cols-3 gap-8">
            {/* لیست آیتم‌های سبد خرید */}
            <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                    <h1 className="text-xl font-bold text-white">سبد خرید ({cart.length})</h1>
                    <button onClick={clearCart} className="text-xs text-rose-400 hover:underline">
                        پاک‌سازی سبد خرید
                    </button>
                </div>

                <div className="space-y-3">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl"
                        >
                            <div className="flex items-center gap-4">
                                {item.image && (
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-16 h-16 object-cover rounded-xl bg-zinc-800"
                                    />
                                )}
                                <div>
                                    <h3 className="text-white font-medium text-sm">{item.title}</h3>
                                    <p className="text-xs text-zinc-400 mt-1 font-mono">
                                        {item.price.toLocaleString()} تومان
                                    </p>
                                </div>
                            </div>

                            {/* کنترل تعداد و حذف */}
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-zinc-700 bg-zinc-800 rounded-xl overflow-hidden">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="px-3 py-1 text-zinc-300 hover:bg-zinc-700 transition"
                                    >
                                        -
                                    </button>
                                    <span className="px-3 text-sm text-white font-mono">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="px-3 py-1 text-zinc-300 hover:bg-zinc-700 transition"
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-zinc-500 hover:text-rose-500 text-sm transition"
                                    title="حذف"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* باکس مجموع و ادامه خرید */}
            <div className="bg-zinc-900 p-6 border border-zinc-800 rounded-2xl h-fit space-y-4">
                <h2 className="text-lg font-bold text-white mb-4">خلاصه فاکتور</h2>
                <div className="space-y-2 text-sm border-b border-zinc-800 pb-4">
                    <div className="flex justify-between text-zinc-400">
                        <span>تعداد کل کالاها:</span>
                        <span className="text-white font-mono">
                            {cart.reduce((total, i) => total + i.quantity, 0)} عدد
                        </span>
                    </div>
                </div>

                <div className="flex justify-between items-center text-base font-bold text-white">
                    <span>جمع کل:</span>
                    <span className="text-emerald-400 font-mono">
                        {getTotalPrice().toLocaleString()} تومان
                    </span>
                </div>

                <Link
                    href="/checkout"
                    className="block w-full text-center py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold transition"
                >
                    ادامه جهت تسویه حساب
                </Link>
            </div>
        </div>
    );
}
