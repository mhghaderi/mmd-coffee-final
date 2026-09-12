export default function PaymentMethodSelector({ selectedMethod, onSelect }) {
    const methods = [
        { id: "online", title: "پرداخت آنلاین (درگاه بانکی)", desc: "با تمامی کارت‌های عضو شتاب" },
        { id: "cod", title: "پرداخت در محل", desc: "ویژه مشتریان تهران" },
    ];

    return (
        <div className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60">
            <h2 className="mb-4 text-base font-bold text-stone-900 dark:text-white">
                انتخاب روش پرداخت
            </h2>
            <div className="space-y-3">
                {methods.map((item) => (
                    <label
                        key={item.id}
                        onClick={() => onSelect(item.id)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all ${
                            selectedMethod === item.id
                                ? "border-coffee-600 bg-coffee-50/50 dark:border-coffee-500 dark:bg-stone-900"
                                : "border-stone-200 text-stone-600 dark:border-stone-800"
                        }`}
                    >
                        <div>
                            <p className="text-xs font-bold text-stone-900 dark:text-white">
                                {item.title}
                            </p>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400">
                                {item.desc}
                            </p>
                        </div>
                        <input
                            type="radio"
                            name="payment"
                            checked={selectedMethod === item.id}
                            onChange={() => {}}
                            className="h-4 w-4 text-coffee-600"
                        />
                    </label>
                ))}
            </div>
        </div>
    );
}
