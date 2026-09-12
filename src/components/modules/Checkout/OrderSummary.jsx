export default function OrderSummary({ subtotal, shippingFee, totalPrice }) {
    return (
        <div className="sticky top-28 space-y-4 rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60">
            <h2 className="border-b border-coffee-100 pb-4 text-base font-bold text-stone-900 dark:border-stone-800 dark:text-white">
                خلاصه صورت‌حساب
            </h2>
            <div className="space-y-3 text-xs">
                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                    <span>مجموع سبد خرید:</span>
                    <span className="font-bold text-stone-800 dark:text-stone-200">
                        {subtotal.toLocaleString("fa-IR")} تومان
                    </span>
                </div>
                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                    <span>هزینه ارسال:</span>
                    <span className="font-bold text-stone-800 dark:text-stone-200">
                        {shippingFee.toLocaleString("fa-IR")} تومان
                    </span>
                </div>
                <div className="border-t border-coffee-100 pt-3 dark:border-stone-800">
                    <div className="flex items-center justify-between text-sm font-bold text-stone-900 dark:text-white">
                        <span>مبلغ قابل پرداخت:</span>
                        <span className="text-lg font-extrabold text-coffee-600 dark:text-coffee-400">
                            {totalPrice.toLocaleString("fa-IR")} تومان
                        </span>
                    </div>
                </div>
            </div>
            <button className="w-full rounded-2xl bg-coffee-900 py-3.5 text-xs font-bold text-white shadow-md transition-all hover:bg-coffee-800 dark:bg-coffee-600 dark:hover:bg-coffee-500">
                تأیید و پرداخت نهایی
            </button>
        </div>
    );
}
