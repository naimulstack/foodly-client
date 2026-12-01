"use client";

import Link from "next/link";
import { Bike, ChefHat, ClipboardList, ShoppingBag } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";
import { buttonVariants } from "../../../../components/ui/button";

const stages = [
    { title: "Placed", icon: ClipboardList },
    { title: "Preparing", icon: ChefHat },
    { title: "On the way", icon: Bike },
    { title: "Delivered", icon: ShoppingBag },
];

export default function CustomerOrdersPage() {
    return (
        <div>
            <PageHeader
                eyebrow="Orders"
                title="My Orders"
                description="Track your food from kitchen to doorstep."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {stages.map((stage, index) => {
                    const Icon = stage.icon;

                    return (
                        <Card
                            key={stage.title}
                            className="border border-gray-100 bg-white ring-0"
                        >
                            <CardContent className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-400">
                                    <Icon size={19} />
                                </span>

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Stage {index + 1}
                                    </p>
                                    <p className="text-sm font-semibold text-gray-700">
                                        {stage.title}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <Card className="mt-6 border border-dashed border-gray-200 bg-white ring-0">
                <CardHeader className="sr-only">
                    <CardTitle>No orders</CardTitle>
                    <CardDescription>Your order history</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col items-center py-14 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-[#16A34A]">
                        <ShoppingBag size={26} />
                    </span>

                    <h3 className="mt-4 text-lg font-semibold text-gray-800">
                        No orders yet
                    </h3>

                    <p className="mt-1 max-w-md text-sm text-gray-500">
                        Your orders will show up here with live status once
                        checkout is connected.
                    </p>

                    <Link
                        href="/foods"
                        className={buttonVariants({
                            className:
                                "mt-5 bg-[#16A34A] text-white hover:bg-green-700",
                        })}
                    >
                        Browse foods
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
