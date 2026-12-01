"use client";

import Link from "next/link";
import {
    ArrowRight,
    Banknote,
    ReceiptText,
    RotateCcw,
    Wallet,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";

const summaries = [
    { title: "Total revenue", value: "\u2014", icon: Banknote },
    { title: "Pending payouts", value: "\u2014", icon: Wallet },
    { title: "Refunds", value: "\u2014", icon: RotateCcw },
];

export default function AdminPaymentsPage() {
    return (
        <div>
            <PageHeader
                eyebrow="Finance"
                title="Payments"
                description="Monitor revenue, payouts and refunds across Foodly."
            />

            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                {summaries.map((summary) => {
                    const Icon = summary.icon;

                    return (
                        <div
                            key={summary.title}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-500">
                                    {summary.title}
                                </p>

                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-400">
                                    <Icon size={19} />
                                </span>
                            </div>

                            <p className="mt-2 text-3xl font-extrabold text-gray-900">
                                {summary.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            <EmptyState
                icon={ReceiptText}
                title="Payments are not connected yet"
                description="Transaction history, restaurant payouts and refunds will show up here once the payments API is available."
                action={
                    <Link
                        href="/dashboard/admin"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                    >
                        Back to overview
                        <ArrowRight size={16} />
                    </Link>
                }
            />
        </div>
    );
}
