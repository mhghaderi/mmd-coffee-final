"use client";

import { useState } from "react";
import Link from "next/link";
import { FiUser, FiPhone, FiLock, FiArrowLeft } from "react-icons/fi";

export default function RegisterForm({ onNextStep }) {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        password: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // ارسال اطلاعات اولیه و رفتن به مرحله تایید کد OTP
        onNextStep(formData.phone);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="mb-2 block text-xs font-bold text-stone-700 dark:text-stone-300">
                    نام و نام خانوادگی
                </label>
                <div className="relative">
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="مثال: محمد امینی"
                        required
                        className="w-full rounded-2xl border border-coffee-200 bg-stone-50 py-3.5 pl-4 pr-11 text-xs text-stone-800 outline-none transition-all focus:border-coffee-500 focus:bg-white dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:focus:border-coffee-400"
                    />
                    <FiUser className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-stone-400" />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-xs font-bold text-stone-700 dark:text-stone-300">
                    شماره موبایل
                </label>
                <div className="relative">
                    <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        required
                        className="w-full rounded-2xl border border-coffee-200 bg-stone-50 py-3.5 pl-4 pr-11 text-xs text-stone-800 outline-none transition-all focus:border-coffee-500 focus:bg-white dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:focus:border-coffee-400"
                    />
                    <FiPhone className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-stone-400" />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-xs font-bold text-stone-700 dark:text-stone-300">
                    تعریف کلمه عبور
                </label>
                <div className="relative">
                    <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="حداقل ۸ کاراکتر"
                        required
                        className="w-full rounded-2xl border border-coffee-200 bg-stone-50 py-3.5 pl-4 pr-11 text-xs text-stone-800 outline-none transition-all focus:border-coffee-500 focus:bg-white dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:focus:border-coffee-400"
                    />
                    <FiLock className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-stone-400" />
                </div>
            </div>

            <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-coffee-900 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-coffee-800 active:scale-[0.98] dark:bg-coffee-600 dark:hover:bg-coffee-500"
            >
                <span>دریافت کد تایید</span>
                <FiArrowLeft className="text-sm" />
            </button>
        </form>
    );
}
