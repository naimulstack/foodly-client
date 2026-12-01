"use client";

import { Bike, ChefHat, ClipboardList, ShoppingBag } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";

const stages = [
    { title: "New", icon: ClipboardList },
    { title: "Preparing", icon: ChefHat },
    { title: "On the way", icon: Bike },
    { title: "Completed", icon: ShoppingBag },
];

export default function RestaurantOrdersPage() {
    return (
        <div>
            <PageHeader
                eyebrow="Operations"
                title="Orders"
                description="Follow every order placed at your restaurant."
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
                    <CardDescription>Incoming orders</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col items-center py-14 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                        <ShoppingBag size={26} />
                    </span>

                    <h3 className="mt-4 text-lg font-semibold text-gray-800">
                        No orders yet
                    </h3>

                    <p className="mt-1 max-w-md text-sm text-gray-500">
                        New orders will appear here as soon as customers start
                        checking out.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
