
"use client";

import Link from "next/link";
import {
    ShieldCheck,
    Lock,
    User,
    Database,
    Cookie,
    Mail,
    ArrowLeft,
} from "lucide-react";

const sections = [
    {
        icon: User,
        title: "Information We Collect",
        content: "When you create a Foodly account, we may collect your name, email address, phone number, delivery address, and profile information. We also collect information related to your orders and interactions with our platform.",
    },
    {
        icon: Database,
        title: "How We Use Your Information",
        content: "We use your information to create and manage your account, process food orders, coordinate deliveries, communicate order updates, improve our services, and provide customer support.",
    },
    {
        icon: Lock,
        title: "Information Security",
        content: "We take reasonable steps to protect your personal information from unauthorized access, misuse, alteration, or disclosure. However, no online platform can guarantee complete security.",
    },
    {
        icon: Cookie,
        title: "Cookies and Tracking",
        content: "Foodly may use cookies and similar technologies to remember preferences, maintain sessions, improve website performance, and understand how users interact with our platform.",
    },
    {
        icon: User,
        title: "Information Sharing",
        content: "We may share necessary order information with restaurants, delivery partners, payment providers, and service providers to complete your requests. We do not sell your personal information.",
    },
    {
        icon: ShieldCheck,
        title: "Your Privacy Rights",
        content: "You can review and update your profile information through your account. You may also contact us to request account deletion or ask questions about how your information is handled, subject to applicable legal requirements.",
    },
    {
        icon: Mail,
        title: "Contact Us",
        content: "If you have questions about this Privacy Policy or your personal information, please contact the Foodly support team through our Contact page.",
    },
];

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC]">

            {/* Hero */}
            <section className="bg-[#16A34A] px-5 py-20 text-center text-white">

                <div className="mx-auto max-w-3xl">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                        <ShieldCheck size={34} />
                    </div>

                    <p className="mt-6 text-sm font-bold tracking-[3px] text-green-100">
                        YOUR PRIVACY MATTERS
                    </p>

                    <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
                        Privacy Policy
                    </h1>

                    <p className="mt-5 leading-7 text-green-50">
                        Your trust matters to us. Learn how Foodly collects,
                        uses, and protects your personal information.
                    </p>

                    <p className="mt-5 text-sm text-green-100">
                        Last Updated: November 28, 2026
                    </p>

                </div>

            </section>

            {/* Content */}
            <section className="mx-auto max-w-4xl px-5 py-16">

                <div className="rounded-2xl border border-green-100 bg-green-50 p-6">

                    <h2 className="text-lg font-bold text-[#1F2937]">
                        Welcome to Foodly!
                    </h2>

                    <p className="mt-3 leading-7 text-gray-600">
                        This Privacy Policy explains how Foodly collects,
                        uses, stores, and shares information when you use
                        our website and services. By using Foodly, you
                        acknowledge this policy.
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

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#16A34A]">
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
                        Have Questions About Your Privacy?
                    </h2>

                    <p className="mt-3 text-gray-500">
                        We're here to help you.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 font-bold text-white transition hover:bg-green-700"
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
