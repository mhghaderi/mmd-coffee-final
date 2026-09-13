import "./global.css";

export const metadata = {
    title: "ممد کافی",
    description: "فروشگاه اینترنتی ممد کافی ، بهترین‌ها را از ما بخواهید",
};

export default function RootLayout({ children }) {
    return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
            {children}
        </html>
    );
}
