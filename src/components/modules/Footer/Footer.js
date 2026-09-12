import Link from "next/link";
import Image from "next/image";
import { MdOutlineCopyright, MdOutlineLocationOn, MdOutlineMail, MdOutlinePhone } from "react-icons/md";
import { FiArrowUpLeft } from "react-icons/fi";

const FOOTER_LINKS = [
  { label: "درباره ممد کافی", href: "/about-us" },
  { label: "تماس با ما", href: "/contact-us" },
  { label: "قوانین و مقررات", href: "/rules" },
  { label: "سوالات متداول", href: "/faq" },
];

const QUICK_LINKS = [
  { label: "فروشگاه دان قهوه", href: "/category" },
  { label: "تجهیزات و ابزارها", href: "/category/tools" },
  { label: "مجله قهوه", href: "/articles" },
  { label: "پیگیری سفارشات", href: "/track-order" },
];

const Footer = () => {
  return (
    <footer className="relative mt-auto border-t border-coffee-900/40 bg-gradient-to-b from-[#1c1412] via-[#140e0d] to-[#0d0908] text-stone-300">
      {/* خط درخشان لبه بالایی */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-coffee-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr]">
          {/* بخش معرفی و تماس */}
          <section className="space-y-6">
            <Link href="/" className="inline-block transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/logo_light.png"
                alt="ممد کافی"
                width={150}
                height={56}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="max-w-md text-sm leading-7 text-stone-400">
              فروشگاه تخصصی <strong className="font-semibold text-coffee-300">ممد کافی</strong>؛ مرجع رست و عرضه تازه‌ترین دان‌های قهوه عربیکا و روبوستا و پیشرفته‌ترین تجهیزات دم‌آوری خانگی و کافه‌ای.
            </p>

            <div className="space-y-3 pt-1">
              {/* آدرس */}
              <div className="group flex items-start gap-3.5 rounded-2xl border border-stone-800/80 bg-stone-900/30 p-3.5 transition-all duration-300 hover:border-coffee-500/40 hover:bg-stone-900/60">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coffee-500/10 text-coffee-400 transition-colors group-hover:bg-coffee-500/20">
                  <MdOutlineLocationOn className="text-xl" />
                </div>
                <p className="pt-1.5 text-xs leading-6 text-stone-400">
                  اصفهان، خیابان جی، دانشگاه آزاد اسلامی (واحد اصفهان)، دانشکده فنی و مهندسی
                </p>
              </div>

              {/* تلفن */}
              <a
                href="tel:03151512020"
                className="group flex items-center gap-3.5 rounded-2xl border border-stone-800/80 bg-stone-900/30 p-3.5 transition-all duration-300 hover:border-coffee-500/40 hover:bg-stone-900/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coffee-500/10 text-coffee-400 transition-colors group-hover:bg-coffee-500/20">
                  <MdOutlinePhone className="text-xl" />
                </div>
                <span className="text-sm font-medium text-stone-300 transition-colors group-hover:text-coffee-400">
                  ۰۳۱-۵۱۵۱۲۰۲۰
                </span>
              </a>

              {/* ایمیل */}
              <a
                href="mailto:support@mmd-coffee.com"
                className="group flex items-center gap-3.5 rounded-2xl border border-stone-800/80 bg-stone-900/30 p-3.5 transition-all duration-300 hover:border-coffee-500/40 hover:bg-stone-900/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coffee-500/10 text-coffee-400 transition-colors group-hover:bg-coffee-500/20">
                  <MdOutlineMail className="text-xl" />
                </div>
                <span className="text-sm font-medium text-stone-300 transition-colors group-hover:text-coffee-400">
                  support@mmd-coffee.com
                </span>
              </a>
            </div>
          </section>

          {/* منوی دسترسی اول */}
          <section className="lg:pt-3">
            <h3 className="mb-6 flex items-center gap-2.5 text-base font-bold text-white">
              <span className="h-5 w-1 rounded-full bg-coffee-500" />
              اطلاعات و راهنما
            </h3>

            <ul className="space-y-1.5">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex w-fit items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-stone-400 transition-all duration-300 hover:pr-4 hover:text-white"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-800/40 text-coffee-400 transition-colors group-hover:bg-coffee-500/20">
                      <FiArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* منوی دسترسی دوم */}
          <section className="lg:pt-3">
            <h3 className="mb-6 flex items-center gap-2.5 text-base font-bold text-white">
              <span className="h-5 w-1 rounded-full bg-coffee-500" />
              دسترسی سریع
            </h3>

            <ul className="space-y-1.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex w-fit items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-stone-400 transition-all duration-300 hover:pr-4 hover:text-white"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-800/40 text-coffee-400 transition-colors group-hover:bg-coffee-500/20">
                      <FiArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* خط جداکننده با لوزی تزئینی */}
        <div className="my-10 flex items-center gap-4 opacity-70">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-stone-800 to-stone-800" />
          <div className="h-2 w-2 rotate-45 border border-coffee-500/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-stone-800 to-stone-800" />
        </div>

        {/* کپی‌رایت و امضا */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-stone-500 sm:flex-row">
          <p className="flex items-center gap-1.5">
            <span>۱۴۰۳</span>
            <MdOutlineCopyright className="text-sm" />
            <span>تمامی حقوق مادی و معنوی متعلق به</span>
            <strong className="font-semibold text-stone-300">ممد کافی</strong>
            <span>می‌باشد.</span>
          </p>

          <p className="text-stone-500">
            طراحی و توسعه با <span className="text-coffee-400">♥</span> توسط{" "}
            <span className="font-semibold text-stone-300">ممدآقا</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;