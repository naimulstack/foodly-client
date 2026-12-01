"use client";

import Link from "next/link";
import {
    ArrowRight,
    ShieldCheck,
    Store,
    UserRound,
    Users,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";

const roles = [
    {
        title: "Customers",
        description: "Browse food and place orders.",
        icon: UserRound,
        tone: "bg-green-50 text-green-700",
    },
    {
        title: "Restaurant owners",
        description: "Manage menus and incoming orders.",
        icon: Store,
        tone: "bg-orange-50 text-orange-600",
    },
    {
        title: "Administrators",
        description: "Oversee the whole marketplace.",
        icon: ShieldCheck,
        tone: "bg-blue-50 text-blue-600",
    },
];

export default function AdminUsersPage() {
    return (
        <div>
            <PageHeader
                eyebrow="People"
                title="Users"
                description="Manage every account registered on Foodly."
            />

            <EmptyState
                icon={Users}
                title="User management is coming soon"
                description="The admin users API is not connected yet. Once it is available you will be able to search accounts, review roles and manage access from here."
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

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {roles.map((role) => {
                    const Icon = role.icon;

                    return (
                        <div
                            key={role.title}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl ${role.tone}`}
                            >
                                <Icon size={22} />
                            </div>

                            <h3 className="mt-4 font-bold text-gray-800">
                                {role.title}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {role.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
