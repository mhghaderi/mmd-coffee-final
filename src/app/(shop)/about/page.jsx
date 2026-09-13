"use client";
// import Breadcrumb from "@/components/modules/breadcrumb/Breadcrumb";
import { FiAward, FiCoffee, FiGlobe } from "react-icons/fi";

const page = () => (
    <>
        {/* <Breadcrumb route="درباره ما" /> */}
        <main className="container mx-auto py-10 sm:py-12">
            <section className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
                <div className="rounded-[2rem] bg-coffee-950 p-8 text-white shadow-lift sm:p-10">
                    <span className="text-xs font-semibold uppercase tracking-[.2em] text-coffee-300">
                        About Set Coffee
                    </span>
                    <h2 className="mt-3 text-3xl font-bold leading-[1.6] sm:text-4xl">
                        فنجان داغ اصفهان ، ممد کافی
                    </h2>
                    <p className="mt-5 text-sm leading-8 text-white/70">
                        تجربه‌ای به قدمت چهار نسل و ارتباط مستمر با مصرف‌کنندگان ضامن این
                        ویژگی‌هاست. از ویژگی‌های بارز مجموعه ممد کافی واردات مواد اولیه به وسیله
                        مدیریت مجموعه و انتخاب بهترین مواد اولیه جهت تولید قهوه است.
                    </p>
                    <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                        {[
                            [FiCoffee, "چهار نسل", "تجربه"],
                            [FiGlobe, "2007", "عضویت SCAE"],
                            [FiAward, "Coffee Diploma", "دانش تخصصی"],
                        ].map(([Icon, big, small]) => (
                            <div
                                key={big}
                                className="rounded-2xl border border-white/10 bg-white/5 p-4"
                            >
                                <Icon className="text-xl text-coffee-300" />
                                <strong className="mt-3 block text-lg">{big}</strong>
                                <span className="text-xs text-white/50">{small}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="space-y-5 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-soft sm:p-10">
                    <span className="text-xs font-semibold text-coffee-500">Set Coffee</span>
                    <h3 className="text-3xl font-bold text-stone-950">داستان ممد کافی</h3>
                    <p className="text-sm leading-8 text-stone-600">
                        مسیری را که بنیان‌گذاران «ممد کافی» در دهه 20 شمسی آغاز کرده‌اند اکنون وارد
                        مرحله جدیدی شده است و در بهمن ماه 94 موفق به اخذ مجوزهای مربوطه از وزارت
                        بهداشت، درمان و آموزش پزشکی و سازمان غذا و دارو شده‌ایم.
                    </p>
                    <p className="text-sm leading-8 text-stone-600">
                        از دیگر افتخارات مجموعه، اخذ مدرک دیپلم دانش قهوه از انجمن قهوه تخصصی اروپا
                        در فروردین ماه سال 95 است. امید داریم با کسب دانش روز دنیا، ارتقای کیفیت و
                        تنوع محصول در حد استانداردهای جهانی را شاهد باشیم.
                    </p>
                    <p className="rounded-2xl bg-stone-100 p-4 text-sm font-medium">
                        صاحب امتیاز: شرکت فنجان داغ خوارزمی
                    </p>
                </div>
            </section>
        </main>
    </>
);
export default page;
