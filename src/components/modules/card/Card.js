import Link from "next/link";
import { FaRegStar, FaStar } from "react-icons/fa";
import { CiSearch, CiHeart } from "react-icons/ci";
import { FiShoppingBag } from "react-icons/fi";

const Card = () => {
    return (
        <article className="group relative overflow-hidden rounded-[1.75rem] border border-stone-200/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-coffee-200 hover:shadow-lift dark:border-stone-800 dark:bg-stone-900 dark:hover:border-coffee-800">
            <div className="relative overflow-hidden bg-gradient-to-b from-stone-50 to-stone-100 p-5 dark:from-stone-900 dark:to-stone-950">
                <span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-pine-700 shadow-sm backdrop-blur dark:bg-stone-900/90 dark:text-pine-500">
                    موجود
                </span>
                <img
                    className="mx-auto aspect-square w-full max-w-[260px] object-contain transition-transform duration-500 group-hover:scale-105"
                    src="https://set-coffee.com/wp-content/uploads/2021/10/041-430x430.png"
                    alt="کپسول قهوه SETpresso"
                />

                <div className="absolute left-4 top-4 flex -translate-x-2 flex-col gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 max-md:translate-x-0 max-md:opacity-100">
                    <Link
                        href="/"
                        className="grid h-10 w-10 place-items-center rounded-xl bg-white text-lg text-stone-700 shadow-md transition hover:bg-coffee-600 hover:text-white dark:bg-stone-800 dark:text-stone-100"
                        aria-label="مشاهده سریع"
                    >
                        <CiSearch />
                    </Link>
                    <button
                        className="grid h-10 w-10 place-items-center rounded-xl bg-white text-lg text-stone-700 shadow-md transition hover:bg-coffee-600 hover:text-white dark:bg-stone-800 dark:text-stone-100"
                        aria-label="افزودن به علاقه‌مندی‌ها"
                    >
                        <CiHeart />
                    </button>
                </div>
            </div>

            <div className="space-y-4 p-5">
                <Link
                    href="/"
                    className="line-clamp-2 min-h-[56px] text-sm font-semibold leading-7 text-stone-800 transition hover:text-coffee-600 dark:text-stone-100 dark:hover:text-coffee-300"
                >
                    کپسول قهوه SETpresso سازگار با دستگاه نسپرسو ( RED ) 10 عددی LIMITED EDITION
                </Link>

                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-[13px] text-amber-400">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaRegStar />
                        <FaRegStar />
                    </div>
                    <span className="text-base font-bold text-stone-900 dark:text-white">
                        825,000 تومان
                    </span>
                </div>

                <button className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-coffee-700 active:scale-[.99] dark:bg-coffee-600 dark:hover:bg-coffee-500">
                    <FiShoppingBag />
                    افزودن به سبد خرید
                </button>
            </div>
        </article>
    );
};

export default Card;
