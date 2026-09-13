import { FaEnvelopeOpenText, FaInternetExplorer, FaPhone, FaTelegramPlane } from "react-icons/fa";
import { PiCoffeeFill } from "react-icons/pi";
import { BiSolidContact } from "react-icons/bi";

const Information = () => {
    const items = [
        [PiCoffeeFill, "شرکت فنجان داغ اصفهان (کارخانه ممد کافی)"],
        [FaInternetExplorer, "mmd-coffee.com"],
        [BiSolidContact, "اصفهان / خیابان جی / دانشگاه آزاد اسلامی / دانشکده فنی و مهندسی"],
        [FaPhone, "021-2222222"],
        [FaEnvelopeOpenText, "coffee[at]mmd-coffee.com"],
        [FaEnvelopeOpenText, "whole[at]mmd-coffee.com"],
        [FaTelegramPlane, "تماس با مدیریت از طریق واتساپ یا تلگرام: 09133334444"],
    ];
    return (
        <aside className="rounded-[2rem] bg-coffee-950 p-6 text-white shadow-lift sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-[.18em] text-coffee-300">
                تماس با ما
            </span>
            <h3 className="mt-1 text-2xl font-bold">اطلاعات تماس</h3>
            <div className="mt-6 space-y-3">
                {items.map(([Icon, text], i) => (
                    <div
                        key={i}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
                    >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-coffee-300">
                            <Icon />
                        </span>
                        <p className="text-sm leading-7 text-white/75">{text}</p>
                    </div>
                ))}
            </div>
        </aside>
    );
};
export default Information;
