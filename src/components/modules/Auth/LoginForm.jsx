"use client";

import { useState } from "react";
import Link from "next/link";
import { FiPhone, FiLock, FiArrowLeft } from "react-icons/fi";

export default function LoginForm({ onSwitchToOtp }) {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // روند ورود کاربر با کلمه عبور
        console.log("Login submitted:", { phone, password });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="mb-2 block text-xs font-bold text-stone-700 dark:text-stone-300">
                    شماره موبایل
                </label>
                <div className="relative">
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        required
                        className="w-full rounded-2xl border border-coffee-200 bg-stone-50 py-3.5 pl-4 pr-11 text-xs text-stone-800 outline-none transition-all focus:border-coffee-500 focus:bg-white dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:focus:border-coffee-400"
                    />
                    <FiPhone className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-stone-400" />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-xs font-bold text-stone-700 dark:text-stone-300">
                    کلمه عبور
                </label>
                <div className="relative">
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full rounded-2xl border border-coffee-200 bg-stone-50 py-3.5 pl-4 pr-11 text-xs text-stone-800 outline-none transition-all focus:border-coffee-500 focus:bg-white dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:focus:border-coffee-400"
                    />
                    <FiLock className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-stone-400" />
                </div>
            </div>

            <div className="flex items-center justify-between text-xs">
                <button
                    type="button"
                    onClick={onSwitchToOtp}
                    className="font-semibold text-coffee-600 hover:underline dark:text-coffee-400"
                >
                    ورود با رمز یک‌بار مصرف (OTP)
                </button>
                <Link
                    href="#"
                    className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
                >
                    فراموشی رمز؟
                </Link>
            </div>

            <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-coffee-900 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-coffee-800 active:scale-[0.98] dark:bg-coffee-600 dark:hover:bg-coffee-500"
            >
                <span>ورود به حساب</span>
                <FiArrowLeft className="text-sm" />
            </button>
        </form>
    );
}
