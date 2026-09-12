"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayoutWrapper from "@/components/modules/Auth/AuthLayoutWrapper";
import LoginForm from "@/components/modules/Auth/LoginForm";
import OtpVerification from "@/components/modules/Auth/OtpVerification";

export default function LoginPage() {
    const [isOtpMode, setIsOtpMode] = useState(false);
    const [phone, setPhone] = useState("");

    return (
        <AuthLayoutWrapper
            title="ورود به حساب کاربری"
            subtitle="به باشگاه علاقمندان MMD Coffee خوش آمدید"
        >
            {isOtpMode ? (
                <OtpVerification
                    phone={phone || "۰۹۱۲۳۴۵۶۷۸۹"}
                    onBack={() => setIsOtpMode(false)}
                />
            ) : (
                <>
                    <LoginForm onSwitchToOtp={() => setIsOtpMode(true)} />
                    <div className="mt-6 border-t border-coffee-100 pt-4 text-center text-xs text-stone-400 dark:border-stone-800">
                        حساب کاربری ندارید؟{" "}
                        <Link
                            href="/register"
                            className="font-bold text-coffee-600 hover:underline dark:text-coffee-400"
                        >
                            ثبت‌نام کنید
                        </Link>
                    </div>
                </>
            )}
        </AuthLayoutWrapper>
    );
}
