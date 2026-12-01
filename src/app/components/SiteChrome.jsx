"use client";

import { usePathname } from "next/navigation";

import Footer from "./footer";

export default function SiteChrome({ children }) {
    const pathname = usePathname() ?? "";

    const isDashboard = pathname.startsWith("/dashboard");

    return (
        <>
            {children}
            {!isDashboard && <Footer />}
        </>
    );
}
