"use client";
// import Breadcrumb from "@/components/modules/breadcrumb/Breadcrumb";

// import Form from "@/components/templates/contact-us/form/Form";
import Information from "@/components/templates/contact/Information";
import Map from "@/components/templates/contact/Map";
import Link from "next/link";

export default function Contact() {
    return (
        <>
            {/* <Breadcrumb route="تماس با ما" /> */}
            <main className="container mx-auto py-10 sm:py-12">
                <div className="mb-8 max-w-2xl">
                    <span className="text-xs font-semibold uppercase tracking-[.18em] text-coffee-500">
                        Contact us
                    </span>
                    <h2 className="mt-1 text-3xl font-bold text-stone-950">ما نزدیک شما هستیم</h2>
                    <p className="mt-2 text-sm leading-7 text-stone-500">
                        برای سوالات، همکاری یا پیگیری سفارش از راه‌های زیر با ما در ارتباط باشید.
                    </p>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* <section className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-4 shadow-soft">
                    <Map
                        position={[35.72021225108499, 51.42222691580869]}
                        center={[35.72021225108499, 51.42222691580869]}
                    >
                        <span className="text-xs font-semibold text-coffee-500">فروشگاه ما</span>
                        <h3 className="mt-2 text-lg font-bold text-stone-900">شعبه جم</h3>
                        <p>
                            تهران – خ کریمخان زند – خ قائم مقام فراهانی – ابتدای خ فجر(جم) – شماره
                            ۱۰
                        </p>
                        <p className="font-semibold">021-88305827</p>
                        <Link
                            href="/about-us"
                            className="inline-flex text-sm font-semibold text-coffee-600"
                        >
                            درباره فروشگاه
                        </Link>
                    </Map>
                </section> */}
                    <Information />

                    <section className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-4 shadow-soft">
                        <Map
                            position={[32.641388590905535, 51.782100575329515]}
                            center={[32.641388590905535, 51.782100575329515]}
                        >
                            <div className="flex flex-col justify-between mt-10">
                           
                                <div>
                                    <span className="text-xs font-semibold text-coffee-500">
                                        فروشگاه ما
                                    </span>
                                    <h3 className="mt-2 text-lg font-bold text-stone-900">
                                        شعبه خوراسگان
                                    </h3>
                                    <p>
                                        اصفهان / خیابان جی / دانشگاه آزاد اسلامی / دانشکده فنی و
                                        مهندسی
                                    </p>
                                    <p className="font-semibold">031-30023232</p>
                                </div>
                                <Link
                                    href="/about-us"
                                    className="inline-flex mt-10 text-sm font-semibold text-coffee-600"
                                >
                                    درباره فروشگاه
                                </Link>
                            </div>
                        </Map>
                    </section>
                </div>
            </main>
        </>
    );
}
