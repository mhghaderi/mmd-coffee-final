export default function UserProfileForm() {
    return (
        <div className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60">
            <h2 className="mb-6 text-lg font-bold text-stone-900 dark:text-white">
                ویرایش اطلاعات حساب
            </h2>
            <form className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700 dark:text-stone-300">
                        نام و نام خانوادگی
                    </label>
                    <input
                        type="text"
                        defaultValue="محمد عزیز"
                        className="w-full rounded-xl border border-coffee-200 bg-stone-50 p-3 text-xs text-stone-800 outline-none focus:border-coffee-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
                    />
                </div>
                <div>
                    <label className="mb-1.5 block text-xs font-bold text-stone-700 dark:text-stone-300">
                        شماره موبایل
                    </label>
                    <input
                        type="text"
                        defaultValue="۰۹۱۲۳۴۵۶۷۸۹"
                        disabled
                        className="w-full rounded-xl border border-stone-200 bg-stone-100 p-3 text-xs text-stone-500 dark:border-stone-800 dark:bg-stone-900/50"
                    />
                </div>
                <div className="sm:col-span-2">
                    <button
                        type="submit"
                        className="rounded-2xl bg-coffee-900 px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-coffee-800 dark:bg-coffee-600 dark:hover:bg-coffee-500"
                    >
                        ذخیره تغییرات
                    </button>
                </div>
            </form>
        </div>
    );
}
