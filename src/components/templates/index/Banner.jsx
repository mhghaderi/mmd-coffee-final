"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

import "@/app/swiper-custom.css";

const slides = [
    {
        image: "/images/banners/001.jpg",
        eyebrow: "یک فنجان، یک تجربه تازه",
        title: "قهوه‌ای برای لحظه‌های دقیق شما",
        text: "از دانه تا فنجان؛ انتخاب‌های تخصصی با طعمی که می‌ماند.",
    },
    {
        image: "/images/banners/002.jpg",
        eyebrow: "انتخاب فصل",
        title: "گرمای واقعی در روزهای سرد",
        text: "ترکیب‌های منتخب برای اسپرسو، موکاپات و قهوه دمی.",
    },
    {
        image: "/images/banners/003.jpg",
        eyebrow: "رُست تازه، عطر ماندگار",
        title: "طعم پاییز را حرفه‌ای‌تر بچشید",
        text: "قهوه‌های تازه‌رُست با پروفایل‌های متنوع برای هر سلیقه.",
    },
];

const Banner = () => {
    return (
        <section className="container mx-auto pt-4 mt-3">
            <Swiper
                dir="rtl"
                loop
                navigation={{
                    prevEl: ".banner-prev",
                    nextEl: ".banner-next",
                }}
                modules={[Navigation, Autoplay]}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                className="banner-slider overflow-hidden rounded-2xl shadow-xl sm:rounded-3xl"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.image}>
                        <div className="relative h-[320px] w-full overflow-hidden sm:h-[440px] lg:h-[560px]">
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                priority
                                className="object-cover"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"
                            />

                            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent" />

                            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10 lg:px-16">
                                <div className="max-w-xl space-y-3 sm:space-y-4 mr-10">
                                    <span className="inline-block text-sm font-medium text-coffee-300/90 sm:text-base">
                                        {slide.eyebrow}
                                    </span>

                                    <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                                        {slide.title}
                                    </h2>

                                    <p className="text-sm leading-relaxed text-stone-200/80 sm:text-base lg:text-lg">
                                        {slide.text}
                                    </p>

                                    <div className="pt-2">
                                        <a
                                            href="/category"
                                            className="inline-block rounded-full bg-coffee-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-coffee-700 hover:shadow-lg hover:shadow-coffee-600/25 sm:text-base"
                                        >
                                            مشاهده محصولات
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}

                <button className="banner-prev" aria-label="اسلاید قبلی">
                    <FiChevronRight />
                </button>
                <button className="banner-next" aria-label="اسلاید بعدی">
                    <FiChevronLeft />
                </button>
            </Swiper>
        </section>
    );
};

export default Banner;
