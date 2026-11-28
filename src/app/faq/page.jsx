
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    Search,
    ChevronDown,
    MessageCircle,
    ShoppingBag,
    CreditCard,
    Truck,
    Store,
    User,
    HelpCircle,
    ArrowRight,
    Utensils,
    Headphones,
} from "lucide-react";

const categories = [
    { name: "All Questions", icon: HelpCircle },
    { name: "General", icon: User },
    { name: "Orders", icon: ShoppingBag },
    { name: "Payments", icon: CreditCard },
    { name: "Delivery", icon: Truck },
    { name: "Restaurant Owners", icon: Store },
];

const faqs = [
    {
        category: "General",
        question: "What is Foodly?",
        answer: "Foodly is an online food marketplace where you can discover restaurants, explore delicious meals, and order your favorite food for convenient delivery.",
    },
    {
        category: "General",
        question: "How do I create a Foodly account?",
        answer: "Click the Sign Up button, enter your name, email address, and password, then create your account. You can also sign up using your Google account.",
    },
    {
        category: "General",
        question: "Can I update my profile information?",
        answer: "Yes! Visit your Profile page to update your personal information, phone number, profile photo, and delivery address.",
    },
    {
        category: "Orders",
        question: "How can I place an order?",
        answer: "Browse restaurants or visit the Foods page, select your favorite food, add it to your cart, and continue to checkout to place your order.",
    },
    {
        category: "Orders",
        question: "Can I cancel my order?",
        answer: "Order cancellation depends on the current order status. Contact our support team as soon as possible if you need help cancelling an order.",
    },
    {
        category: "Orders",
        question: "Where can I see my order history?",
        answer: "You can view your previous orders and check order details from the My Orders section of your account.",
    },
    {
        category: "Orders",
        question: "Can I order from multiple restaurants at once?",
        answer: "Foodly may restrict a single cart to one restaurant per order. Check your cart before checkout to see which restaurant your items belong to.",
    },
    {
        category: "Payments",
        question: "What payment methods are available?",
        answer: "Available payment methods are displayed during checkout. Depending on availability, Foodly may support online payments and cash on delivery.",
    },
    {
        category: "Payments",
        question: "Is my payment information secure?",
        answer: "Foodly takes reasonable steps to protect payment-related information. Payment processing is handled through supported payment services when available.",
    },
    {
        category: "Payments",
        question: "How can I request a refund?",
        answer: "If you experience a payment or order issue, contact our support team with your order details. Refund eligibility depends on the order status and applicable refund policy.",
    },
    {
        category: "Delivery",
        question: "How long does delivery take?",
        answer: "Delivery time depends on restaurant preparation, your location, traffic, and other conditions. Estimated delivery times are shown when available.",
    },
    {
        category: "Delivery",
        question: "Can I change my delivery address?",
        answer: "You should confirm your delivery address before placing an order. If you need to change it after ordering, contact support immediately. Changes may not always be possible.",
    },
    {
        category: "Delivery",
        question: "What should I do if my food arrives late?",
        answer: "Please contact our support team with your order information. We will help you check the delivery status and assist with the issue.",
    },
    {
        category: "Restaurant Owners",
        question: "How can I register my restaurant on Foodly?",
        answer: "Create a Foodly account and select Restaurant Owner during registration. Follow the vendor onboarding process to submit your restaurant information for review.",
    },
    {
        category: "Restaurant Owners",
        question: "How can I manage my restaurant?",
        answer: "After your restaurant account is approved, you can access the Vendor Dashboard to manage restaurant information, food items, prices, and incoming orders.",
    },
    {
        category: "Restaurant Owners",
        question: "Does Foodly charge restaurant owners?",
        answer: "Foodly may offer different vendor monetization options, including applicable commissions or subscription plans. Any applicable charges should be communicated before activation.",
    },
];

export default function FAQPage() {
    const [activeCategory, setActiveCategory] = useState("All Questions");
    const [search, setSearch] = useState("");
    const [openIndex, setOpenIndex] = useState(null);

    const filteredFaqs = faqs.filter((faq) => {
        const matchesCategory =
            activeCategory === "All Questions" ||
            faq.category === activeCategory;

        const matchesSearch =
            faq.question.toLowerCase().includes(search.toLowerCase()) ||
            faq.answer.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-[#F8FAFC]">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#16A34A] px-5 py-20 text-center text-white">

                <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
                <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-white/10" />

                <div className="relative mx-auto max-w-3xl">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                        <MessageCircle size={34} />
                    </div>

                    <p className="mt-6 text-sm font-bold tracking-[3px] text-green-100">
                        WE'RE HERE TO HELP
                    </p>

                    <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
                        Frequently Asked Questions
                    </h1>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-green-50">
                        Got questions? We've got answers. Find everything
                        you need to know about ordering, delivery, payments,
                        and more.
                    </p>

                    {/* Search */}
                    <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl">

                        <Search className="shrink-0 text-gray-400" size={22} />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setOpenIndex(null);
                            }}
                            placeholder="Search your question..."
                            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                        />

                    </div>

                    <p className="mt-4 text-sm text-green-100">
                        Find quick answers and enjoy a better Foodly experience.
                    </p>

                </div>
            </section>

            {/* FAQ Section */}
            <section className="mx-auto max-w-6xl px-5 py-16">

                {/* Category Filter */}
                <div className="mb-10 text-center">

                    <p className="text-sm font-bold tracking-widest text-[#FF6B00]">
                        HELP CENTER
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-[#1F2937]">
                        How can we help you?
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Browse questions by category.
                    </p>

                </div>

                <div className="mb-10 flex flex-wrap justify-center gap-3">

                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <button
                                key={category.name}
                                onClick={() => {
                                    setActiveCategory(category.name);
                                    setOpenIndex(null);
                                }}
                                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                                    activeCategory === category.name
                                        ? "border-[#16A34A] bg-[#16A34A] text-white shadow-lg shadow-green-100"
                                        : "border-gray-200 bg-white text-gray-600 hover:border-[#16A34A] hover:text-[#16A34A]"
                                }`}
                            >
                                <Icon size={17} />
                                {category.name}
                            </button>
                        );
                    })}

                </div>

                {/* Questions */}
                <div className="mx-auto max-w-4xl">

                    <div className="mb-5 flex items-center justify-between">

                        <h3 className="font-bold text-[#1F2937]">
                            {activeCategory}
                        </h3>

                        <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-[#16A34A]">
                            {filteredFaqs.length} Questions
                        </span>

                    </div>

                    <div className="space-y-4">

                        {filteredFaqs.map((faq, index) => (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border bg-white transition ${
                                    openIndex === index
                                        ? "border-green-200 shadow-md"
                                        : "border-gray-100 shadow-sm"
                                }`}
                            >

                                <button
                                    onClick={() =>
                                        setOpenIndex(
                                            openIndex === index ? null : index
                                        )
                                    }
                                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                                >

                                    <div className="flex items-start gap-4">

                                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#16A34A]">
                                            <HelpCircle size={19} />
                                        </div>

                                        <div>
                                            <p className="font-bold text-[#1F2937]">
                                                {faq.question}
                                            </p>

                                            <span className="mt-2 inline-block rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-gray-500">
                                                {faq.category}
                                            </span>
                                        </div>

                                    </div>

                                    <div className={`shrink-0 rounded-full p-2 transition ${
                                        openIndex === index
                                            ? "rotate-180 bg-green-50 text-[#16A34A]"
                                            : "bg-gray-50 text-gray-400"
                                    }`}>
                                        <ChevronDown size={19} />
                                    </div>

                                </button>

                                {openIndex === index && (
                                    <div className="border-t border-gray-100 px-6 pb-6 pt-4">

                                        <p className="pl-0 leading-7 text-gray-500 sm:pl-13">
                                            {faq.answer}
                                        </p>

                                    </div>
                                )}

                            </div>
                        ))}

                        {filteredFaqs.length === 0 && (
                            <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center">

                                <Search
                                    size={40}
                                    className="mx-auto text-gray-300"
                                />

                                <h3 className="mt-4 text-xl font-bold text-[#1F2937]">
                                    No questions found
                                </h3>

                                <p className="mt-2 text-gray-500">
                                    Try another keyword or select a different category.
                                </p>

                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setActiveCategory("All Questions");
                                    }}
                                    className="mt-5 font-bold text-[#16A34A] hover:text-[#FF6B00]"
                                >
                                    Clear Filters
                                </button>

                            </div>
                        )}

                    </div>

                </div>

            </section>

            {/* Contact Support */}
            <section className="px-5 pb-20">

                <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#1F2937] px-6 py-12 text-center text-white sm:px-12">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF6B00]">
                        <Headphones size={32} />
                    </div>

                    <h2 className="mt-6 text-3xl font-extrabold">
                        Still have questions?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
                        Can't find the answer you're looking for?
                        Our support team is ready to help you.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#FF6B00] px-7 py-4 font-bold text-white transition hover:bg-orange-600"
                    >
                        Contact Support
                        <ArrowRight size={19} />
                    </Link>

                    <p className="mt-7 text-sm text-gray-400">
                        Foodly • Eat Good • Live Happy
                    </p>

                </div>

            </section>

        </main>
    );
}
