"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { IoCloseOutline, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FiHeart, FiShoppingBag, FiUser } from "react-icons/fi";

const NAV_LINKS = [
  { label: "صفحه اصلی", href: "/" },
  { label: "فروشگاه", href: "/category" },
  { label: "مقالات تخصصی", href: "/articles" },
  { label: "درباره ما", href: "/about-us" },
  { label: "تماس با ما", href: "/contact-us" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme ? savedTheme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const nextTheme = !prev;
      document.documentElement.classList.toggle("dark", nextTheme);
      localStorage.setItem("theme", nextTheme ? "dark" : "light");
      return nextTheme;
    });
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-coffee-200/50 bg-white/80 backdrop-blur-xl shadow-soft dark:border-coffee-900/40 dark:bg-[#0d0c0b]/85"
            : "border-b border-transparent bg-coffee-50/60 backdrop-blur-md dark:bg-[#0d0c0b]/60"
        }`}
      >
        <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:h-22 sm:px-8">
          {/* برند / لوگو */}
          <Link href="/" className="flex items-center gap-3 transition-transform hover:scale-105">
            <Image
              className="h-11 w-auto object-contain dark:hidden"
              src="/images/logo.png"
              alt="ممد کافی"
              width={160}
              height={50}
              priority
            />
            <Image
              className="hidden h-11 w-auto object-contain dark:block"
              src="/images/logo_light.png"
              alt="ممد کافی"
              width={160}
              height={50}
              priority
            />
          </Link>

          {/* منوی اصلی - دسکتاپ */}
          <ul className="hidden items-center gap-1 rounded-2xl border border-coffee-200/60 bg-white/60 p-1.5 shadow-sm backdrop-blur-md dark:border-stone-800 dark:bg-stone-900/60 lg:flex">
            {NAV_LINKS.map(({ label, href }) => {
              const active = href === "/" ? pathname === "/" : pathname?.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-coffee-600 text-white shadow-md dark:bg-coffee-600"
                        : "text-stone-700 hover:bg-coffee-100/70 hover:text-coffee-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* دکمه‌ها و اکشن‌ها */}
          <div className="flex items-center gap-2">
            {/* تغییر تم */}
            <button
              onClick={toggleTheme}
              aria-label="تغییر حالت شب و روز"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-coffee-200/80 bg-white text-lg text-coffee-800 shadow-sm transition-all hover:border-coffee-400 hover:bg-coffee-100/50 dark:border-stone-800 dark:bg-stone-900 dark:text-coffee-300 dark:hover:border-coffee-700 dark:hover:bg-stone-800"
            >
              {darkMode ? <IoSunnyOutline className="text-amber-400" /> : <IoMoonOutline />}
            </button>

            {/* علاقه‌مندی‌ها */}
            <Link
              href="/wishlist"
              aria-label="علاقه‌مندی‌ها"
              className="relative hidden h-11 w-11 items-center justify-center rounded-2xl border border-coffee-200/80 bg-white text-lg text-stone-700 shadow-sm transition-all hover:border-coffee-400 hover:text-coffee-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-coffee-700 dark:hover:text-coffee-400 sm:flex"
            >
              <FiHeart />
              <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-coffee-600 px-1.5 text-[11px] font-bold text-white shadow">
                2
              </span>
            </Link>

            {/* سبد خرید */}
            <Link
              href="/cart"
              aria-label="سبد خرید"
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-coffee-900 text-lg text-white shadow-md transition-all hover:bg-coffee-800 dark:bg-coffee-600 dark:hover:bg-coffee-500"
            >
              <FiShoppingBag />
              <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pine-500 px-1.5 text-[11px] font-bold text-white ring-2 ring-white dark:ring-stone-950">
                3
              </span>
            </Link>

            {/* ورود / حساب کاربری */}
            <Link
              href="/login-register"
              className="hidden h-11 items-center gap-2 rounded-2xl border border-coffee-300/70 bg-white px-4 text-sm font-semibold text-coffee-900 shadow-sm transition-all hover:border-coffee-500 hover:bg-coffee-50 dark:border-stone-800 dark:bg-stone-900 dark:text-coffee-200 dark:hover:border-coffee-700 dark:hover:bg-stone-800 xl:flex"
            >
              <FiUser className="text-base text-coffee-600 dark:text-coffee-400" />
              ورود / ثبت‌نام
            </Link>

            {/* دکمه منوی موبایل */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="منوی موبایل"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-coffee-200 bg-white text-xl text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 lg:hidden"
            >
              {menuOpen ? <IoCloseOutline /> : <HiOutlineMenuAlt3 />}
            </button>
          </div>
        </div>

        {/* کشوی منوی موبایل */}
        <div
          className={`grid transition-all duration-300 ease-in-out lg:hidden ${
            menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden border-t border-coffee-200/60 bg-white/95 backdrop-blur-lg dark:border-stone-800 dark:bg-stone-950/95">
            <div className="container mx-auto space-y-3 px-4 py-5">
              <div className="grid gap-1.5">
                {NAV_LINKS.map(({ label, href }) => {
                  const active = href === "/" ? pathname === "/" : pathname?.startsWith(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        active
                          ? "bg-coffee-600 text-white"
                          : "text-stone-700 hover:bg-coffee-100 dark:text-stone-200 dark:hover:bg-stone-900"
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-coffee-100 pt-3 dark:border-stone-800">
                <Link
                  href="/wishlist"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-coffee-100/70 px-4 py-3 text-sm font-medium text-coffee-900 dark:bg-stone-900 dark:text-stone-200"
                >
                  <FiHeart className="text-coffee-600" /> علاقه مندی
                </Link>
                <Link
                  href="/login-register"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-coffee-900 px-4 py-3 text-sm font-medium text-white shadow dark:bg-coffee-600"
                >
                  <FiUser /> ورود / عضویت
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;