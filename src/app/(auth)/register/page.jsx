"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayoutWrapper from "@/components/modules/Auth/AuthLayoutWrapper";
import RegisterForm from "@/components/modules/Auth/RegisterForm";
import OtpVerification from "@/components/modules/Auth/OtpVerification";

export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [phone, setPhone] = useState("");

    const handleNextStep = (userPhone) => {
        setPhone(userPhone);
        setStep(2);
    };

    return (
        <AuthLayoutWrapper
            title="ایجاد حساب کاربری"
            subtitle="جهت تکمیل ثبت‌نام و ثبت سفارش اطلاعات زیر را وارد کنید"
        >
            {step === 1 ? (
                <>
                    <RegisterForm onNextStep={handleNextStep} />
                    <div className="mt-6 border-t border-coffee-100 pt-4 text-center text-xs text-stone-400 dark:border-stone-800">
                        قبلاً ثبت‌نام کرده‌اید؟{" "}
                        <Link
                            href="/login"
                            className="font-bold text-coffee-600 hover:underline dark:text-coffee-400"
                        >
                            ورود به حساب
                        </Link>
                    </div>
                </>
            ) : (
                <OtpVerification phone={phone} onBack={() => setStep(1)} />
            )}
        </AuthLayoutWrapper>
    );
}
