"use client";

import Link from "next/link";
import { FiUser, FiShoppingBag, FiHeart, FiLogOut } from "react-icons/fi";

export default function DashboardSidebar({ activeTab, setActiveTab }) {
    const menuItems = [
        { id: "orders", label: "سفارش‌های من", icon: FiShoppingBag },
        { id: "profile", label: "اطلاعات حساب کاربر", icon: FiUser },
        { id: "favorites", label: "علاقه‌مندی‌ها", icon: FiHeart },
    ];

    return (
        <aside className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60">
            <div className="mb-6 flex items-center gap-3 border-b border-coffee-100 pb-4 dark:border-stone-800">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coffee-100 font-bold text-coffee-800 dark:bg-stone-900 dark:text-coffee-300">
                    م‌ک
                </div>
                <div>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-white">محمد عزیز</h3>
                    <span className="text-xs text-stone-400">۰۹۱۲۳۴۵۶۷۸۹</span>
                </div>
            </div>

            <nav className="space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
                                isActive
                                    ? "bg-coffee-600 text-white shadow-sm"
                                    : "text-stone-600 hover:bg-coffee-50 dark:text-stone-400 dark:hover:bg-stone-900"
                            }`}
                        >
                            <Icon className="text-base" />
                            {item.label}
                        </button>
                    );
                })}

                <button className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold text-red-500 transition-all hover:bg-red-50 dark:hover:bg-stone-900">
                    <FiLogOut className="text-base" />
                    خروج از حساب
                </button>
            </nav>
        </aside>
    );
}
