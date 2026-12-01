
import Link from "next/link";
import { redirect } from "next/navigation";
import {
    Check,
    CheckCircle2,
    ShoppingBag,
    ArrowRight,
    Home,
    Mail,
    ShieldCheck,
} from "lucide-react";

import { stripe } from "../../../lib/stripe";

export default async function Success({ searchParams }) {
    const { session_id } = await searchParams;

    if (!session_id) {
        throw new Error("Please provide a valid session_id.");
    }

    const {
        status,
        payment_status,
        customer_details,
        amount_total,
        currency,
    } = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["line_items", "payment_intent"],
    });

    if (status === "open") {
        return redirect("/checkout");
    }

    if (status !== "complete" || payment_status !== "paid") {
        return redirect("/");
    }

    const formattedAmount = new Intl.NumberFormat("en-BD", {
        style: "currency",
        currency: currency?.toUpperCase() || "BDT",
    }).format((amount_total || 0) / 100);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-12">
            <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50">

                {/* Success Header */}
                <div className="relative overflow-hidden bg-green-600 px-6 py-12 text-center text-white">
                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
                    <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-white/10" />

                    <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/30 bg-white text-green-600 shadow-lg">
                        <Check size={48} strokeWidth={3} />
                    </div>

                    <h1 className="relative mt-6 text-3xl font-bold">
                        Payment Successful!
                    </h1>

                    <p className="relative mt-2 text-sm text-green-50">
                        Your payment has been completed successfully.
                    </p>
                </div>

                {/* Order Details */}
                <div className="px-6 py-8 sm:px-10">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Thank You for Your Order!
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            We appreciate your business. Your payment was
                            received successfully. Get ready to enjoy
                            delicious food from Foodly!
                        </p>
                    </div>

                    {/* Payment Status */}
                    <div className="mt-8 rounded-2xl border border-green-100 bg-green-50/70 p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-white p-3 text-green-600">
                                    <ShoppingBag size={22} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-gray-900">
                                        Payment Status
                                    </p>
                                    <p className="mt-1 text-xs text-green-700">
                                        Transaction completed
                                    </p>
                                </div>
                            </div>

                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                Paid
                            </span>
                        </div>

                        <div className="my-5 border-t border-green-100" />

                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                                Amount Paid
                            </span>

                            <span className="text-xl font-bold text-gray-900">
                                {formattedAmount}
                            </span>
                        </div>
                    </div>

                    {/* Customer Email */}
                    <div className="mt-5 flex items-start gap-3 rounded-xl border border-gray-100 p-4">
                        <div className="rounded-lg bg-orange-50 p-2 text-[#FF6B00]">
                            <Mail size={20} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-900">
                                Confirmation Email
                            </p>

                            <p className="mt-1 break-all text-sm text-gray-500">
                                {customer_details?.email || "Email not available"}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                Your checkout confirmation details are associated
                                with this email.
                            </p>
                        </div>
                    </div>

                    {/* Secure Payment */}
                    <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                        <ShieldCheck size={16} className="text-green-600" />
                        Secure payment powered by Stripe
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        <Link
                            href="/foods"
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            <ShoppingBag size={18} />
                            Continue Shopping
                            <ArrowRight size={16} />
                        </Link>

                        <Link
                            href="/"
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-green-600 hover:text-green-600"
                        >
                            <Home size={18} />
                            Back to Home
                        </Link>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 bg-gray-50 px-6 py-5 text-center">
                    <p className="text-sm font-semibold text-gray-700">
                        Foodly
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                        Delicious food, delivered with love.
                    </p>
                </div>
            </div>
        </main>
    );
}
