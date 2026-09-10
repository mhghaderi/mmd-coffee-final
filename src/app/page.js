import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Banner from "@/components/templates/index/banner/Banner";
export default function Home() {
    return (
        <>
            <Navbar />
            <Banner />
            <main className="container mx-auto px-4 py-8 min-h-100">
                <div className="rounded-lg border-2 border-dashed border-coffee-400 bg-stone-50/5 p-8 text-center">
                    <h1 className="text-3xl font-bold text-white">صفحه اصلی</h1>
                    <p className="mt-2 text-stone-400">محتوای اصلی اینجا قرار می‌گیرد</p>
                </div>
            </main>
            <Footer />
        </>
    );
}
