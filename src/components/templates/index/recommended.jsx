import Link from "next/link";
import { FaChevronLeft } from "react-icons/fa6";
import Card from "@/components/modules/card/Card";

const Recommended = () => {
    return (
        <section className="container mx-auto py-16 sm:py-20">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[.2em] text-coffee-500">
                        Latest products
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl">
                        آخرین محصولات
                    </h2>
                    <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                        تازه‌ترین انتخاب‌ها برای تجربه بهتر قهوه
                    </p>
                </div>
                <Link
                    className="inline-flex w-fit items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-coffee-300 hover:text-coffee-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
                    href="/category"
                >
                    مشاهده همه <FaChevronLeft className="text-xs" />
                </Link>
            </div>
            <main
                data-aos="fade-up"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </main>
        </section>
    );
};

export default Recommended;
