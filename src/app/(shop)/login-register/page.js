"use client";

import Link from "next/link";
import { useState } from "react";
import Login from "@/components/templates/login-register/login/Login";
import Register from "@/components/templates/login-register/register/Register";
import { FiCoffee, FiArrowRight } from "react-icons/fi";

const LoginRegister = () => {
    const [type, setType] = useState("login");
    const showRegisterForm = () => setType("register");
    const showloginForm = () => setType("login");

    return (
        <main className="grid min-h-screen bg-stone-50 dark:bg-[#0d0c0b] lg:grid-cols-[.95fr_1.05fr]">
            <section className="flex items-center justify-center p-5 sm:p-8 lg:p-12">
                <div className="w-full max-w-md" data-aos="fade-up">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition hover:text-coffee-600 dark:text-stone-400"
                    >
                        <FiArrowRight /> بازگشت به فروشگاه
                    </Link>
                    <div className="rounded-[2rem] border border-stone-200/70 bg-white p-6 shadow-lift dark:border-stone-800 dark:bg-stone-900 sm:p-8">
                        <div className="mb-7">
                            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-coffee-50 text-xl text-coffee-600 dark:bg-coffee-950 dark:text-coffee-300">
                                <FiCoffee />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-[.18em] text-coffee-500">
                                Set Coffee Account
                            </span>
                            <h1 className="mt-1 text-2xl font-bold text-stone-950 dark:text-white">
                                {type === "login" ? "خوش برگشتید" : "ساخت حساب کاربری"}
                            </h1>
                            <p className="mt-2 text-sm leading-7 text-stone-500 dark:text-stone-400">
                                {type === "login"
                                    ? "برای ادامه وارد حساب کاربری خود شوید."
                                    : "اطلاعات خود را وارد کنید و به قهوه ست بپیوندید."}
                            </p>
                        </div>
                        {type === "login" ? (
                            <Login showRegisterForm={showRegisterForm} />
                        ) : (
                            <Register showloginForm={showloginForm} />
                        )}
                    </div>
                </div>
            </section>

            <section className="relative hidden min-h-screen overflow-hidden lg:block">
                <img
                    src="https://neurosciencenews.com/files/2023/06/coffee-brain-caffeine-neuroscincces.jpg"
                    alt="قهوه"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-12 text-white xl:p-16">
                    <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs backdrop-blur">
                        Coffee makes moments
                    </span>
                    <h2 className="mt-4 max-w-xl text-4xl font-bold leading-[1.55] xl:text-5xl">
                        یک حساب، برای تجربه‌ای ساده‌تر و سریع‌تر
                    </h2>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
                        سفارش‌ها، علاقه‌مندی‌ها و ارتباط با پشتیبانی را یکجا مدیریت کنید.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default LoginRegister;
