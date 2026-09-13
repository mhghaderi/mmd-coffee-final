import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";

export default function ShopLayout({ children }) {
    return (
        <body className="bg-gray-50 text-gray-800 antialiased">
            <Navbar />
            {children}
            <Footer />
        </body>
    );
}
