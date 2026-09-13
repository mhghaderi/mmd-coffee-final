import Link from "next/link";
import {
    MdOutlineCopyright,
    MdOutlineLocationOn,
    MdOutlineMail,
    MdOutlinePhone,
} from "react-icons/md";
import { FiArrowUpLeft } from "react-icons/fi";

const Footer = () => {
    return (
        <footer className="mt-20 border-t border-stone-800 bg-[#171412] text-stone-300">
            <div className="container mx-auto py-12 sm:py-16">
                <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.25fr_.8fr_.8fr]">
                    <section>
                        <img
                            src="/images/logo_light.png"
                            alt="قهوه ست"
                            className="mb-5 h-14 w-auto object-contain"
                        />
                        <p className="max-w-sm text-base font-semibold leading-8 text-white">
                            شرکت فنجان داغ خوارزمی، فروشگاه اینترنتی قهوه ست
                        </p>
                        <div className="mt-6 space-y-3 text-sm leading-7 text-stone-400">
                            <div className="flex items-start gap-3">
                                <MdOutlineLocationOn className="mt-1 shrink-0 text-lg text-coffee-400" />
                                <p>
                                    تهران، شریف آباد، شهرک صنعتی خوارزمی فاز 2، بلوار بهارستان،
                                    خیابان ماگنولیا بلوک آ117
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <MdOutlinePhone className="shrink-0 text-lg text-coffee-400" />
                                <p>پیگیری سفارشات: 02188305827</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <MdOutlineMail className="shrink-0 text-lg text-coffee-400" />
                                <p>support [at] set-coffee.com</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h4 className="mb-5 text-base font-bold text-white">منوی فوتر</h4>
                        <ul className="space-y-2 text-sm text-stone-400">
                            {[
                                ["تماس با ما", "/contact-us"],
                                ["درباره ما", "/about-us"],
                                ["قوانین", "/rules"],
                            ].map(([label, href]) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-2 py-1.5 transition hover:text-white"
                                    >
                                        <FiArrowUpLeft className="text-coffee-400 transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h4 className="mb-5 text-base font-bold text-white">دسترسی سریع</h4>
                        <ul className="space-y-2 text-sm text-stone-400">
                            {[
                                ["فروشگاه", "/category"],
                                ["سبد خرید", "/cart"],
                                ["علاقه‌مندی‌ها", "/wishlist"],
                            ].map(([label, href]) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-2 py-1.5 transition hover:text-white"
                                    >
                                        <FiArrowUpLeft className="text-coffee-400 transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-7 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
                            <img
                                src="/images/license1.png"
                                width={50}
                                height={50}
                                alt="مجوز"
                                className="rounded-lg bg-white p-1"
                            />
                            <img
                                src="/images/license3.png"
                                width={50}
                                height={50}
                                alt="مجوز"
                                className="rounded-lg bg-white p-1"
                            />
                            <img
                                src="/images/license2.svg"
                                width={42}
                                height={50}
                                alt="مجوز"
                                className="rounded-lg bg-white p-1"
                            />
                        </div>
                    </section>
                </div>
            </div>
            <div className="border-t border-white/10">
                <div className="container mx-auto flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-stone-500 sm:flex-row sm:text-right">
                    <p className="flex flex-wrap items-center justify-center gap-1 sm:justify-start">
                        2026 <MdOutlineCopyright /> تمام حقوق متعلق است به{" "}
                        <strong className="text-stone-300">ممد کافی</strong>
                    </p>
                    <p>
                        طراحی و اجرا <strong className="text-stone-300">ممدآقا</strong>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
