"use client";

import { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";

export default function OtpVerification({ phone, onBack }) {
    const [otp, setOtp] = useState(["", "", "", "", ""]);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;
        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // فوکوس خودکار به اینپوت بعدی
        if (element.value && element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    const handleVerify = (e) => {
        e.preventDefault();
        const code = otp.join("");
        console.log("Verifying OTP:", code, "for phone:", phone);
    };

    return (
        <form onSubmit={handleVerify} className="space-y-6 text-center">
            <div>
                <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">
                    کد پیامک‌شده را وارد کنید
                </h3>
                <p className="mt-1 text-xs text-stone-400">
                    کد تایید ۵ رقمی به شماره{" "}
                    <span className="font-bold dir-ltr inline-block">{phone}</span> ارسال شد.
                </p>
            </div>

            <div className="flex justify-center gap-2 dir-ltr">
                {otp.map((data, index) => (
                    <input
                        key={index}
                        type="text"
                        maxLength="1"
                        value={data}
                        onChange={(e) => handleChange(e.target, index)}
                        onFocus={(e) => e.target.select()}
                        className="h-12 w-12 rounded-xl border border-coffee-200 bg-stone-50 text-center text-lg font-bold text-stone-900 outline-none focus:border-coffee-500 focus:bg-white dark:border-stone-800 dark:bg-stone-900 dark:text-white dark:focus:border-coffee-400"
                    />
                ))}
            </div>

            <div className="space-y-3">
                <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-coffee-900 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-coffee-800 active:scale-[0.98] dark:bg-coffee-600 dark:hover:bg-coffee-500"
                >
                    <FiCheckCircle className="text-base" />
                    تایید و ادامه
                </button>

                <button
                    type="button"
                    onClick={onBack}
                    className="text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                >
                    تغییر شماره / بازگشت
                </button>
            </div>
        </form>
    );
}
