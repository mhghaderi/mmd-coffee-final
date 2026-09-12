"use client";
import { useState } from "react";

export default function ProductTabs({ details, description }) {
    const [activeTab, setActiveTab] = useState("specs");

    return (
        <div className="mt-12 rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60 lg:p-8">
            <div className="flex border-b border-stone-200 dark:border-stone-800">
                <button
                    onClick={() => setActiveTab("specs")}
                    className={`border-b-2 px-6 pb-4 text-sm font-bold transition-all ${
                        activeTab === "specs"
                            ? "border-coffee-600 text-coffee-600 dark:border-coffee-400 dark:text-coffee-400"
                            : "border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400"
                    }`}
                >
                    مشخصات تخصصی
                </button>
                <button
                    onClick={() => setActiveTab("desc")}
                    className={`border-b-2 px-6 pb-4 text-sm font-bold transition-all ${
                        activeTab === "desc"
                            ? "border-coffee-600 text-coffee-600 dark:border-coffee-400 dark:text-coffee-400"
                            : "border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400"
                    }`}
                >
                    توضیحات تکمیلی
                </button>
            </div>

            <div className="pt-6">
                {activeTab === "specs" && (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(details).map(([key, val]) => (
                            <div
                                key={key}
                                className="flex justify-between rounded-xl bg-stone-50 p-3.5 dark:bg-stone-900/50"
                            >
                                <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                                    {key}:
                                </span>
                                <span className="text-xs font-bold text-stone-800 dark:text-stone-200">
                                    {val}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "desc" && (
                    <p className="text-sm leading-8 text-stone-600 dark:text-stone-300">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
