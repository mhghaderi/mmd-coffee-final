"use client";
import Link from "next/link";
import { NavbarLinks } from "@/data/data";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { BiHeart, BiShoppingBag } from "react-icons/bi";
import { FiHeart, FiShoppingBag, FiUser } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const Navbar = () => {
    const items = NavbarLinks;
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(true);
    return (
        <header
            className={`bg-coffee-50 ${scrolled && "drop-shadow-[0_2px_16px_rgba(0,0,0,0.1)]"}`}
        >
            <nav className="container mx-auto py-4  flex items-center justify-between ">
                <img src="/images/logo.png" alt="website-logo" />
                <ul className="flex items-center gap-2 bg-coffee-50 px-2 py-2 rounded-2xl drop-shadow-[0_0px_2px_rgba(0,0,0,0.14)] ">
                    {items.map((link) => {
                        return (
                            <li key={link.id}>
                                <Link
                                    href={link.link}
                                    className={`block text-sm text-black px-4 py-2 rounded-xl transition-all ${pathname === link.link ? "bg-coffee-600 text-white" : "hover:bg-coffee-200"}`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex items-center gap-2.5">
                    <Link
                        href="/wishlist"
                        className="relative py-2 px-2 bg-white  rounded-xl text-black transition-all bg-white border border-coffee-200 hover:border-coffee-400 "
                    >
                        <FiHeart size={"20px"} />
                        <span className="absolute -top-3 -left-2 bg-coffee-300 w-6 h-6 text-center rounded-full border border-white">
                            1
                        </span>
                    </Link>

                    <Link
                        href="/cart"
                        className="relative py-2 px-2 bg-coffee-950 hover:bg-coffee-800  rounded-xl transition-all "
                        aria-label="سبد خرید"
                    >
                        <FiShoppingBag size={"20px"} className="text-white" />
                        <span className="absolute -top-3 -left-2 bg-coffee-300 w-6 h-6 text-center rounded-full border border-white">
                            1
                        </span>
                    </Link>

                    <Link
                        href="/login-register"
                        className="flex items-center gap-2  py-2 px-3 rounded-xl text-black transition-all bg-white border border-coffee-200 hover:border-coffee-400"
                    >
                        <FiUser size={"20px"} />
                        <span className="text-sm">ورود / عضویت</span>
                    </Link>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
