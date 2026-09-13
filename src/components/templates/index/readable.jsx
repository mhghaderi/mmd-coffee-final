import Link from "next/link";
import { FiArrowLeft, FiCoffee, FiGift } from "react-icons/fi";

const Readable = () => {
    return (
        <section className="border-y border-stone-200/70 bg-stone-100/70 py-16 transition-colors sm:py-20">
            <div className="container mx-auto space-y-6">
                <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
                    <article
                        data-aos="fade-up-right"
                        className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-stone-950 text-white shadow-lift sm:min-h-[500px]"
                    >
                        <img
                            src="/images/coffee-image-1.jpg"
                            alt="قهوه حرفه‌ای"
                            className="absolute inset-0 h-full w-full object-cover opacity-70"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs backdrop-blur">
                                <FiCoffee /> خرید قهوه، به سبک حرفه‌ای‌ها
                            </span>
                            <h3 className="mt-4 max-w-lg text-3xl font-bold leading-[1.5] sm:text-4xl">
                                زیبایی امروز را با قهوه «ست» کنید
                            </h3>
                            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
                                انتخاب دقیق، رُست تازه و تجربه‌ای که از اولین عطر شروع می‌شود.
                            </p>
                        </div>
                    </article>

                    <article className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-coffee-700 shadow-lift sm:min-h-[500px]">
                        <img
                            src="/images/clubset1.jpg"
                            alt="باشگاه مشتریان ست"
                            className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-luminosity"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/95 via-coffee-900/50 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-2xl backdrop-blur">
                                <FiGift />
                            </div>
                            <h3 className="text-3xl font-bold">باشگاه مشتریان ست</h3>
                            <p className="mt-2 text-sm text-white/70">
                                برای مشتریان وفادار قهوه ست؛ تجربه‌ای فراتر از خرید.
                            </p>
                        </div>
                    </article>
                </div>

                <div className="grid overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-soft lg:grid-cols-2">
                    <div className="min-h-[380px] lg:min-h-[520px]">
                        <img
                            src="/images/Home32.jpg"
                            alt="داستان قهوه ست"
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div
                        data-aos="fade-up"
                        className="flex flex-col justify-center p-7 sm:p-10 lg:p-14"
                    >
                        <img
                            className="mb-6 h-16 w-16 object-contain"
                            src="/images/coffee-svg-2.svg"
                            alt=""
                        />
                        <span className="text-xs font-bold uppercase tracking-[.2em] text-coffee-500">
                            Set Coffee Story
                        </span>
                        <h3 className="mt-2 text-4xl font-bold tracking-tight text-stone-950">
                            چرا قهوه ست
                        </h3>
                        <p className="mt-5 text-sm leading-8 text-stone-600">
                            برخورداری از تجربه و قدمت کافی و آگاهی از ذائقه مصرف‌کنندگان راهنمای ما
                            در برآورده ساختن نیاز مشتریان قهوه تخصصی است. تجربه‌ای به قدمت چهار نسل
                            و ارتباط مستمر با مصرف‌کنندگان، پشتوانه این مسیر است.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                href="/about-us"
                                className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-coffee-600 px-5 text-sm font-semibold text-white transition hover:bg-coffee-700"
                            >
                                بیشتر بخوانید <FiArrowLeft />
                            </Link>
                            <Link
                                href="/products"
                                className="inline-flex min-h-11 items-center rounded-2xl border border-stone-200 px-5 text-sm font-semibold text-stone-700 transition hover:border-coffee-300 hover:text-coffee-700"
                            >
                                فروشگاه
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Readable;
