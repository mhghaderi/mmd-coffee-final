"use client";
import { useState } from "react";
import { FiShoppingBag, FiStar, FiTruck, FiCoffee, FiShield } from "react-icons/fi";

export default function ProductInfo({ product }) {
    const [selectedWeight, setSelectedWeight] = useState(product.weights[0]);
    const [selectedGrind, setSelectedGrind] = useState(product.grindTypes[0]);
    const [quantity, setQuantity] = useState(1);

    const handleQuantity = (type) => {
        if (type === "inc") setQuantity((prev) => prev + 1);
        if (type === "dec" && quantity > 1) setQuantity((prev) => prev - 1);
    };

    return (
        <div className="flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between border-b border-coffee-100 pb-4 dark:border-stone-800">
                    <span className="rounded-lg bg-coffee-100 px-3 py-1 text-xs font-bold text-coffee-800 dark:bg-stone-900 dark:text-coffee-300">
                        برند: {product.brand}
                    </span>
                    <div className="flex items-center gap-1.5 text-sm text-amber-500">
                        <FiStar className="fill-amber-500" />
                        <span className="font-bold">{product.rating}</span>
                        <span className="text-xs text-stone-400">
                            ({product.reviewsCount} دیدگاه)
                        </span>
                    </div>
                </div>

                <h1 className="mt-4 text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
                    {product.title}
                </h1>
                <p className="mt-1 text-sm font-medium text-stone-400 ltr:text-left">
                    {product.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-coffee-600 dark:text-coffee-400">
                        {product.price.toLocaleString("fa-IR")}
                    </span>
                    <span className="text-sm font-semibold text-stone-500 dark:text-stone-400">
                        تومان
                    </span>
                </div>

                {/* انتخاب وزن */}
                <div className="mt-6">
                    <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
                        انتخاب وزن:
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                        {product.weights.map((w) => (
                            <button
                                key={w}
                                onClick={() => setSelectedWeight(w)}
                                className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all ${
                                    selectedWeight === w
                                        ? "border-coffee-600 bg-coffee-600 text-white shadow-sm"
                                        : "border-stone-200 bg-stone-50 text-stone-700 hover:border-coffee-300 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
                                }`}
                            >
                                {w}
                            </button>
                        ))}
                    </div>
                </div>

                {/* انتخاب نوع آسیاب */}
                <div className="mt-6">
                    <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
                        نوع آسیاب:
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {product.grindTypes.map((g) => (
                            <button
                                key={g}
                                onClick={() => setSelectedGrind(g)}
                                className={`rounded-xl border p-2.5 text-right text-xs font-medium transition-all ${
                                    selectedGrind === g
                                        ? "border-coffee-600 bg-coffee-50/80 font-bold text-coffee-900 ring-1 ring-coffee-600 dark:bg-stone-900 dark:text-coffee-300"
                                        : "border-stone-200 text-stone-600 hover:border-coffee-300 dark:border-stone-800 dark:text-stone-400"
                                }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 border-t border-coffee-100 pt-6 dark:border-stone-800">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex h-12 w-32 items-center justify-between rounded-2xl border border-stone-200 bg-stone-50 p-2 dark:border-stone-800 dark:bg-stone-900">
                        <button
                            onClick={() => handleQuantity("inc")}
                            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white font-bold dark:bg-stone-800"
                        >
                            +
                        </button>
                        <span className="font-bold text-stone-800 dark:text-stone-200">
                            {quantity.toLocaleString("fa-IR")}
                        </span>
                        <button
                            onClick={() => handleQuantity("dec")}
                            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white font-bold dark:bg-stone-800"
                        >
                            -
                        </button>
                    </div>

                    <button className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-coffee-900 px-6 font-bold text-white shadow-md hover:bg-coffee-800 dark:bg-coffee-600 dark:hover:bg-coffee-500">
                        <FiShoppingBag className="text-xl" />
                        افزودن به سبد خرید
                    </button>
                </div>
            </div>
        </div>
    );
}
