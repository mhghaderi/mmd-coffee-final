export default function ShippingAddressForm({ formData, onChange }) {
    return (
        <div className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60">
            <h2 className="mb-4 text-base font-bold text-stone-900 dark:text-white">
                اطلاعات گیرنده و آدرس ارسال
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700 dark:text-stone-300">
                        نام و نام خانوادگی
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={onChange}
                        className="w-full rounded-xl border border-coffee-200 bg-stone-50 p-3 text-xs text-stone-800 outline-none focus:border-coffee-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
                    />
                </div>
                <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700 dark:text-stone-300">
                        شماره تماس
                    </label>
                    <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={onChange}
                        className="w-full rounded-xl border border-coffee-200 bg-stone-50 p-3 text-xs text-stone-800 outline-none focus:border-coffee-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
                    />
                </div>
                <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-bold text-stone-700 dark:text-stone-300">
                        آدرس دقیق پستی
                    </label>
                    <textarea
                        name="address"
                        rows="3"
                        value={formData.address}
                        onChange={onChange}
                        className="w-full rounded-xl border border-coffee-200 bg-stone-50 p-3 text-xs text-stone-800 outline-none focus:border-coffee-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
                    />
                </div>
            </div>
        </div>
    );
}
