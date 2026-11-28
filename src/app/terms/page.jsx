
"use client";

import Link from "next/link";
import {
    FileText,
    UserCheck,
    ShoppingBag,
    CreditCard,
    Truck,
    AlertCircle,
    ShieldCheck,
    Mail,
    ArrowLeft,
} from "lucide-react";

const sections = [
    {
        icon: UserCheck,
        title: "Account Registration",
        content: "You must provide accurate and complete information when creating a Foodly account. You are responsible for maintaining the security of your login credentials and all activities performed through your account.",
    },
    {
        icon: ShoppingBag,
        title: "Orders and Food Services",
        content: "Customers can browse restaurants, explore food items, and place orders through Foodly. All orders are subject to restaurant availability, operating hours, and order confirmation.",
    },
    {
        icon: CreditCard,
        title: "Pricing and Payments",
        content: "Food prices, delivery fees, taxes, and other applicable charges will be displayed during checkout. Foodly may support different payment methods depending on availability. Customers must provide accurate payment information.",
    },
    {
        icon: Truck,
        title: "Delivery Policy",
        content: "Foodly coordinates food delivery through its delivery service arrangements. Delivery estimates are approximate and may vary due to traffic, weather, restaurant preparation time, and other circumstances.",
    },
    {
        icon: UserCheck,
        title: "Restaurant Owner Responsibilities",
        content: "Restaurant Owners must provide accurate restaurant details, food descriptions, prices, images, and availability. They are responsible for food quality, hygiene, order preparation, and complying with applicable food safety requirements. Restaurant Owner access may require Foodly approval.",
    },
    {
        icon: AlertCircle,
        title: "Cancellation and Refunds",
        content: "Order cancellation and refund eligibility depend on the order status, payment method, and applicable Foodly policies. Customers should contact support as soon as possible if there is an issue with an order.",
    },
    {
        icon: ShieldCheck,
        title: "Prohibited Activities",
        content: "Users must not provide false information, misuse the platform, interfere with its security, upload unlawful content, or attempt to access another user's account without authorization.",
    },
    {
        icon: FileText,
        title: "Changes to These Terms",
        content: "Foodly may update these Terms and Conditions when necessary. Updated terms will be published on this page. Continued use of the platform after changes take effect indicates acceptance of the updated terms, where permitted by applicable law.",
    },
    {
        icon: Mail,
        title: "Contact and Support",
        content: "For questions, complaints, or assistance regarding these terms, please contact the Foodly support team through our Contact page.",
    },
];

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC]">

            {/* Hero */}
            <section className="bg-[#FF6B00] px-5 py-20 text-center text-white">

                <div className="mx-auto max-w-3xl">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                        <FileText size={34} />
                    </div>

                    <p className="mt-6 text-sm font-bold tracking-[3px] text-orange-100">
                        PLEASE READ CAREFULLY
                    </p>

                    <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
                        Terms & Conditions
                    </h1>

                    <p className="mt-5 leading-7 text-orange-50">
                        These terms explain the rules and responsibilities
                        for using Foodly's food marketplace.
                    </p>

                    <p className="mt-5 text-sm text-orange-100">
                        Last Updated: November 28, 2026
                    </p>

                </div>

            </section>

            {/* Content */}
            <section className="mx-auto max-w-4xl px-5 py-16">

                <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6">

                    <h2 className="text-lg font-bold text-[#1F2937]">
                        Welcome to Foodly
                    </h2>

                    <p className="mt-3 leading-7 text-gray-600">
                        By accessing or using Foodly, you agree to follow
                        these Terms and Conditions. Please read them
                        carefully before using our services.
                    </p>

                </div>

                <div className="mt-10 space-y-5">

                    {sections.map((section, index) => {
                        const Icon = section.icon;

                        return (
                            <div
                                key={index}
                                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                            >

                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF6B00]">
                                        <Icon size={22} />
                                    </div>

                                    <h2 className="text-lg font-bold text-[#1F2937]">
                                        {section.title}
                                    </h2>

                                </div>

                                <p className="mt-4 leading-7 text-gray-500">
                                    {section.content}
                                </p>

                            </div>
                        );
                    })}

                </div>

                <div className="mt-10 rounded-2xl bg-white p-6 text-center shadow-sm">

                    <h2 className="text-xl font-bold text-[#1F2937]">
                        Need Help?
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Contact our support team if you have any questions.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 font-bold text-white transition hover:bg-orange-700"
                    >
                        <Mail size={18} />
                        Contact Us
                    </Link>

                </div>

                <Link
                    href="/"
                    className="mt-10 inline-flex items-center gap-2 font-semibold text-[#16A34A] hover:text-[#FF6B00]"
                >
                    <ArrowLeft size={18} />
                    Back to Homepage
                </Link>

            </section>

        </main>
    );
}
