"use client";
import Image from "next/image";
import { FiTrash2 } from "react-icons/fi";

export default function CartItem({ item, onUpdateQty, onRemove }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-coffee-200/60 bg-white p-4 shadow-soft dark:border-stone-800 dark:bg-stone-950/60 sm:p-6">
            <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-coffee-50 dark:bg-stone-900 sm:h-24 sm:w-24">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 sm:text-base">
                        {item.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap gap-2 text-xs text-stone-500 dark:text-stone-400">
                        <span>
                            وزن: <strong>{item.weight}</strong>
                        </span>
                        <span>•</span>
                        <span>
                            آسیاب: <strong>{item.grind}</strong>
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-coffee-100 pt-3 dark:border-stone-800 sm:border-0 sm:pt-0 sm:justify-end sm:gap-6">
                <div className="flex h-10 w-28 items-center justify-between rounded-xl border border-stone-200 bg-stone-50 p-1 dark:border-stone-800 dark:bg-stone-900">
                    <button
                        onClick={() => onUpdateQty(item.id, "inc")}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-white font-bold dark:bg-stone-800"
                    >
                        +
                    </button>
                    <span className="text-xs font-bold text-stone-800 dark:text-stone-200">
                        {item.quantity.toLocaleString("fa-IR")}
                    </span>
                    <button
                        onClick={() => onUpdateQty(item.id, "dec")}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-white font-bold dark:bg-stone-800"
                    >
                        -
                    </button>
                </div>

                <div className="hidden text-left sm:block">
                    <span className="block text-xs text-stone-400">قیمت کل</span>
                    <span className="text-base font-extrabold text-coffee-600 dark:text-coffee-400">
                        {(item.price * item.quantity).toLocaleString("fa-IR")} تومان
                    </span>
                </div>

                <button
                    onClick={() => onRemove(item.id)}
                    className="flex h-10 w-10 items-center justify-center text-stone-400 hover:text-red-500"
                >
                    <FiTrash2 className="text-lg" />
                </button>
            </div>
        </div>
    );
}
