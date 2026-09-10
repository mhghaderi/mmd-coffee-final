import Link from "next/link";
import Image from "next/image";
import {
    MdOutlineCopyright,
    MdOutlineLocationOn,
    MdOutlineMail,
    MdOutlinePhone,
} from "react-icons/md";
import { FiArrowUpLeft } from "react-icons/fi";

const FOOTER_LINKS = [
    ["تماس با ما", "/contact-us"],
    ["درباره ما", "/about-us"],
    ["قوانین", "/rules"],
];

const QUICK_LINKS = [
    ["فروشگاه", "/category"],
    ["مقالات", "/articles"],
    ["سبد خرید", "/cart"],
    ["علاقه‌مندی‌ها", "/wishlist"],
];

const Footer = () => {
    return (
        <footer className="mt-auto border-t border-stone-800/60 bg-gradient-to-b from-[#1a1715] to-[#0f0d0b] text-stone-300">
            {/* Top accent */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-coffee-500/50 to-transparent" />

            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
                {/* Main Footer */}
                <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
                    {/* Brand / Contact */}
                    <section>
                        <Link
                            href="/"
                            className="mb-6 inline-block transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            <Image
                                src="/images/logo_light.png"
                                alt="قهوه ست"
                                width={140}
                                height={56}
                                className="h-14 w-auto object-contain"
                            />
                        </Link>

                        <p className="mb-7 max-w-md text-sm leading-7 text-stone-400">
                            فروشگاه اینترنتی قهوه ممد کافی
                            <br />
                            همراه شما برای انتخاب بهترین قهوه و تجهیزات تخصصی.
                        </p>

                        <div className="space-y-3">
                            {/* Address */}
                            <div className="group flex items-start gap-3 rounded-2xl border border-stone-800/70 bg-stone-900/20 p-3.5 transition-all duration-300 hover:border-coffee-500/30 hover:bg-stone-900/40">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coffee-500/10 text-coffee-400">
                                    <MdOutlineLocationOn className="text-xl" />
                                </div>

                                <p className="pt-1 text-xs leading-6 text-stone-400">
                                    اصفهان ، خیابان جی ، دانشگاه آراد اسلامی ( واحد اصفهان ) ،
                                    دانشکده فنی و مهندسی
                                </p>
                            </div>

                            {/* Phone */}
                            <a
                                href="tel:02188305827"
                                className="group flex items-center gap-3 rounded-2xl border border-stone-800/70 bg-stone-900/20 p-3.5 transition-all duration-300 hover:border-coffee-500/30 hover:bg-stone-900/40"
                            >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coffee-500/10 text-coffee-400">
                                    <MdOutlinePhone className="text-xl" />
                                </div>

                                <span className="text-sm text-stone-400 transition-colors group-hover:text-coffee-400">
                                    51512020 - 031
                                </span>
                            </a>

                            {/* Email */}
                            <a
                                href="mailto:support@set-coffee.com"
                                className="group flex items-center gap-3 rounded-2xl border border-stone-800/70 bg-stone-900/20 p-3.5 transition-all duration-300 hover:border-coffee-500/30 hover:bg-stone-900/40"
                            >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coffee-500/10 text-coffee-400">
                                    <MdOutlineMail className="text-xl" />
                                </div>

                                <span className="text-sm text-stone-400 transition-colors group-hover:text-coffee-400">
                                    support@mmd-coffee.com
                                </span>
                            </a>
                        </div>
                    </section>

                    {/* Footer Menu */}
                    <section className="lg:pt-4">
                        <h4 className="mb-7 flex items-center gap-3 text-sm font-bold text-white">
                            <span className="h-6 w-1 rounded-full bg-coffee-500" />
                            منوی فوتر
                        </h4>

                        <ul className="space-y-2">
                            {FOOTER_LINKS.map(([label, href]) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group flex w-fit items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-stone-400 transition-all duration-300 hover:bg-stone-800/40 hover:pr-5 hover:text-white"
                                    >
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-800/50 text-coffee-400 transition-all duration-300 group-hover:bg-coffee-500/10">
                                            <FiArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </span>

                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Quick Links */}
                    <section className="lg:pt-4">
                        <h4 className="mb-7 flex items-center gap-3 text-sm font-bold text-white">
                            <span className="h-6 w-1 rounded-full bg-coffee-500" />
                            دسترسی سریع
                        </h4>

                        <ul className="space-y-2">
                            {QUICK_LINKS.map(([label, href]) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group flex w-fit items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-stone-400 transition-all duration-300 hover:bg-stone-800/40 hover:pr-5 hover:text-white"
                                    >
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-800/50 text-coffee-400 transition-all duration-300 group-hover:bg-coffee-500/10">
                                            <FiArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </span>

                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                {/* Divider */}
                <div className="my-12 flex items-center gap-5">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-stone-800" />
                    <div className="h-2 w-2 rotate-45 border border-coffee-500/40" />
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-stone-800" />
                </div>

                {/* Bottom */}
                <div className="flex flex-col items-center justify-between gap-4 text-xs text-stone-500 sm:flex-row">
                    <p className="flex items-center gap-1.5">
                        <span>۱۴۰۲</span>
                        <MdOutlineCopyright />
                        <span>تمامی حقوق محفوظ است</span>
                        <strong className="font-semibold text-stone-300">ممد کافی </strong>
                    </p>

                    <p className="text-stone-500/70">
                        طراحی و اجرا <span className="font-medium text-stone-300">ممدآقا</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
