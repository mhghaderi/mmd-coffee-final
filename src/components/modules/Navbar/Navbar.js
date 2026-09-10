"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { IoCloseOutline, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FiHeart, FiShoppingBag, FiUser } from "react-icons/fi";

const links = [
    ["صفحه", "/"],
    ["فروشگاه", "/category"],
    ["مقالات", "/articles"],
    ["تماس با ما", "/contact-us"],
    ["درباره ما", "/about-us"],
    // ['قوانین', '/rules'],
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            return savedTheme === "dark";
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.pageYOffset > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
    }, [darkMode]);

    const toggleTheme = useCallback(() => {
        const nextTheme = !darkMode;
        setDarkMode(nextTheme);
        document.documentElement.classList.toggle("dark", nextTheme);
        localStorage.setItem("theme", nextTheme ? "dark" : "light");
    }, [darkMode]);

    return (
        <nav
            className={` sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled ? "border-stone-200/80 bg-stone-50/90 shadow-soft backdrop-blur-xl dark:border-stone-800 dark:bg-[#0d0c0b]/95" : "border-transparent bg-stone-50/95 backdrop-blur-md dark:bg-[#0d0c0b]/95"}`}
        >
            <div className="flex container mx-auto min-h-[76px] items-center justify-between gap-4 lg:min-h-[88px]">
                <Link href="/">
                    <Image
                        className="dark:hidden h-11 w-auto object-contain sm:h-12"
                        src="/images/logo.png"
                        alt="ممد کافی"
                        width={200}
                        height={200}
                        priority
                    />
                    <Image
                        className="hidden dark:block h-11 w-auto object-contain sm:h-12"
                        src="/images/logo_light.png"
                        alt="ممد کافی"
                        width={200}
                        height={200}
                        priority
                    />
                </Link>

                <ul className="text-sm hidden lg:flex items-center gap-1 rounded-2xl border border-stone-200/70 bg-white/70 p-1.5 shadow-sm dark:border-stone-800 dark:bg-stone-900/70">
                    {links.map(([label, href]) => {
                        const active = href === "/" ? pathname === "/" : pathname?.startsWith(href);
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={`font-semibold block rounded-xl px-3.5 py-2 transition
                                ${active ? "bg-coffee-600 text-white shadow-sm" : "text-stone-600 hover:text-stone-950 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"}`}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                        onClick={toggleTheme}
                        className="grid h-10 w-10 place-items-center rounded-xl border border-stone-200 bg-white text-lg text-stone-700 transition hover:border-coffee-300 hover:bg-coffee-50  dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-coffee-800 dark:hover:bg-coffee-950 sm:h-11 sm:w-11 sm:rounded-2xl"
                    >
                        {darkMode ? <IoSunnyOutline /> : <IoMoonOutline />}
                    </button>
                    <Link
                        href="/wishlist"
                        className="relative hidden h-11 w-11 place-items-center rounded-2xl border border-stone-200 bg-white text-lg text-stone-700 transition hover:border-coffee-300 hover:text-coffee-400 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 sm:grid"
                        aria-label="علاقه‌مندی‌ها"
                    >
                        <FiHeart />
                        <span className="absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coffee-600 px-1 text-[10px] font-bold text-white">
                            1
                        </span>
                    </Link>
                    <Link
                        href="/cart"
                        className="relative grid h-10 w-10 place-items-center rounded-xl bg-stone-950 text-lg text-white shadow-sm transition hover:bg-coffee-700 dark:bg-coffee-600 dark:hover:bg-coffee-500 sm:h-11 sm:w-11 sm:rounded-2xl"
                        aria-label="سبد خرید"
                    >
                        <FiShoppingBag />
                        <span className="absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coffee-500 px-1 text-[10px] font-bold text-white ring-2 ring-stone-50 dark:ring-[#0d0c0b]">
                            1
                        </span>
                    </Link>
                    <Link
                        href="/login-register"
                        className="hidden min-h-11 items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-700 transition hover:border-coffee-300 hover:text-coffee-700 dark:hover:text-coffee-400 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 xl:flex"
                    >
                        <FiUser className="text-base" />
                        ورود / عضویت
                    </Link>
                    <button
                        onClick={() => setMenuOpen((open) => !open)}
                        className="grid h-10 w-10 place-items-center rounded-xl border border-stone-200 bg-white text-xl text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 lg:hidden"
                        aria-label="منوی موبایل"
                    >
                        {menuOpen ? <IoCloseOutline /> : <HiOutlineMenuAlt3 />}
                    </button>
                </div>
            </div>
            <div
                className={`overflow-hidden border-t border-stone-200/70 bg-white transition-all duration-300 dark:border-stone-800 dark:bg-stone-950 lg:hidden ${
                    menuOpen
                        ? "max-h-[520px] opacity-100"
                        : "max-h-0 border-t-transparent opacity-0"
                }`}
            >
                <div className="container py-4">
                    <div className="grid gap-1">
                        {links.map(([label, href]) => {
                            const active =
                                href === "/" ? pathname === "/" : pathname?.startsWith(href);
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                                        active
                                            ? "bg-coffee-600 text-white"
                                            : "text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-900"
                                    }`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-stone-200 pt-3 dark:border-stone-800">
                            <Link
                                href="/wishlist"
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-2xl bg-stone-100 px-4 py-3 text-sm font-medium dark:bg-stone-900"
                            >
                                <FiHeart /> علاقه‌مندی
                            </Link>
                            <Link
                                href="/login-register"
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-2xl bg-stone-950 px-4 py-3 text-sm font-medium text-white dark:bg-coffee-600"
                            >
                                <FiUser /> ورود / عضویت
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
