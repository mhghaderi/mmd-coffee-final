export default function OrderHistory() {
    const orders = [
        {
            id: "MMD-1004",
            date: "۱۴۰۲/۰۶/۲۰",
            status: "تحویل شده",
            total: 870000,
            items: ["قهوه اتیوپی یرگاچف (۲۵۰g)", "قهوه برزیل سنتوس (۵۰۰g)"],
        },
        {
            id: "MMD-1003",
            date: "۱۴۰۲/۰۵/۱۵",
            status: "درحال پردازش",
            total: 420000,
            items: ["قهوه کلمبیا سوپرمو (۲۵۰g)"],
        },
    ];

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-bold text-stone-900 dark:text-white">تاریخچه سفارش‌ها</h2>
            <div className="space-y-4">
                {orders.map((order) => (
                    <div
                        key={order.id}
                        className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-coffee-100 pb-3 text-xs dark:border-stone-800">
                            <span className="font-bold text-stone-800 dark:text-stone-200">
                                کد سفارش: {order.id}
                            </span>
                            <span className="text-stone-400">{order.date}</span>
                            <span className="rounded-xl bg-emerald-100 px-3 py-1 font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400">
                                {order.status}
                            </span>
                        </div>
                        <div className="mt-3 text-xs text-stone-600 dark:text-stone-400">
                            <p>اقلام: {order.items.join(" ، ")}</p>
                            <p className="mt-2 text-sm font-extrabold text-coffee-600 dark:text-coffee-400">
                                مبلغ کل: {order.total.toLocaleString("fa-IR")} تومان
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
