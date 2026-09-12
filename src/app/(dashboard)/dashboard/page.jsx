"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/modules/Dashboard/Sidebar";
import OrderHistory from "@/components/modules/Dashboard/OrderHistory";
import UserProfileForm from "@/components/modules/Dashboard/UserProfileForm";

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState("orders");

    return (
        <main className="min-h-screen bg-coffee-50 pb-20 pt-8 dark:bg-[#0d0c0b]">
            <div className="container mx-auto px-4 sm:px-8">
                <h1 className="mb-8 text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
                    حساب کاربری من
                </h1>

                <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                    </div>

                    <div className="lg:col-span-8">
                        {activeTab === "orders" && <OrderHistory />}
                        {activeTab === "profile" && <UserProfileForm />}
                        {activeTab === "favorites" && (
                            <div className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60 text-xs text-stone-500">
                                لیست علاقه‌مندی‌ها خالی است.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
