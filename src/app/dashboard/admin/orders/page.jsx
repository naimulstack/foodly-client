"use client";

import Link from "next/link";
import {
    ArrowRight,
    Bike,
    ChefHat,
    ClipboardList,
    ShoppingBag,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";

const pipeline = [
    { title: "Placed", icon: ClipboardList },
    { title: "Preparing", icon: ChefHat },
    { title: "On the way", icon: Bike },
    { title: "Delivered", icon: ShoppingBag },
];

export default function AdminOrdersPage() {
    return (
        <div>
            <PageHeader
                eyebrow="Operations"
                title="Orders"
                description="Track every order placed across the marketplace."
            />

            <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {pipeline.map((step, index) => {
                    const Icon = step.icon;

                    return (
                        <div
                            key={step.title}
                            className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-400">
                                <Icon size={19} />
                            </span>

                            <div>
                                <p className="text-xs text-gray-400">
                                    Stage {index + 1}
                                </p>
                                <p className="text-sm font-semibold text-gray-700">
                                    {step.title}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <EmptyState
                icon={ShoppingBag}
                title="No orders yet"
                description="Orders will appear here once checkout is connected to the backend. Customers can already browse restaurants and add food to their cart."
                action={
                    <Link
                        href="/dashboard/admin/foods"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                    >
                        Manage foods
                        <ArrowRight size={16} />
                    </Link>
                }
            />
        </div>
    );
}
