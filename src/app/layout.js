import "./global.css";
import Script from "next/script";
import localFont from "next/font/local";
export const metadata = {
    title: "ممد کافی",
    description: "فروشگاه اینترنتی ممد کافی ، تجهیزات و محصولات تخصصی قهوه",
};

const vazir = localFont({
    src: [
        {
            path: "../font/vazir/Vazir-Thin-FD-WOL.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../font/vazir/Vazir-Light-FD-WOL.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../font/vazir/Vazir-FD-WOL.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../font/vazir/Vazir-Medium-FD-WOL.woff2",
            weight: "600",
            style: "normal",
        },
        {
            path: "../font/vazir/Vazir-Bold-FD-WOL.woff2",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-vazir",
    display: "swap",
});

const themeScript = `
    try{
        const savedTheme = localStorage.getItem('theme');
        const isDark = savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.classList.toggle('dark', isDark);
    }catch(e){}
`;

export default function RootLayout({ children }) {
    return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
            <head>
                <Script
                    id="theme-script"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{ __html: themeScript }}
                />
            </head>

            <body className={vazir.variable}>{children}</body>
        </html>
    );
}
