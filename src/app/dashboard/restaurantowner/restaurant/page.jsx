"use client";

import { Clock, MapPin, Phone, Star, Truck, Wallet } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import useCollection from "../../components/useCollection";
import { formatCurrency } from "../../components/format";
import { Card, CardContent } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Skeleton } from "../../../../components/ui/skeleton";

export default function RestaurantDetailsPage() {
    const { items, loading } = useCollection("/restaurants");

    const restaurant = items[0];

    const details = [
        { icon: MapPin, label: "Address", value: restaurant?.address },
        { icon: Phone, label: "Phone", value: restaurant?.phone },
        {
            icon: Clock,
            label: "Opening hours",
            value: restaurant?.openingHours,
        },
        {
            icon: Truck,
            label: "Delivery",
            value: `${restaurant?.deliveryTime} \u00B7 ${formatCurrency(
                restaurant?.deliveryFee
            )}`,
        },
        {
            icon: Wallet,
            label: "Minimum order",
            value: formatCurrency(restaurant?.minimumOrder),
        },
        { icon: Star, label: "Category", value: restaurant?.category },
    ];

    return (
        <div>
            <PageHeader
                eyebrow="Restaurant"
                title="My Restaurant"
                description="Storefront details customers see on Foodly."
            />

            <Card className="max-w-4xl overflow-hidden border border-gray-100 bg-white py-0 ring-0">
                {loading ? (
                    <Skeleton className="h-64 w-full bg-gray-100" />
                ) : (
                    <>
                        <div className="relative h-52 w-full bg-gray-100">
                            <img
                                src={
                                    restaurant?.coverImage ?? restaurant?.image
                                }
                                alt={restaurant?.name}
                                className="h-full w-full object-cover"
                            />

                            <Badge className="absolute left-4 top-4 bg-white/90 text-green-700">
                                {restaurant?.isOpen ? "Open now" : "Closed"}
                            </Badge>
                        </div>

                        <CardContent className="space-y-6 p-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">
                                        {restaurant?.name}
                                    </h3>
                                    <p className="text-sm text-gray-400">
                                        {restaurant?.category}
                                    </p>
                                </div>

                                <div className="flex items-center gap-1 text-lg font-bold text-amber-600">
                                    <Star
                                        size={18}
                                        className="fill-amber-400 text-amber-400"
                                    />
                                    {restaurant?.rating}

                                    <span className="text-sm font-normal text-gray-400">
                                        ({restaurant?.totalReviews} reviews)
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm leading-relaxed text-gray-600">
                                {restaurant?.description}
                            </p>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {details.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="flex gap-3 rounded-xl border border-gray-100 p-4"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                                                <Icon size={19} />
                                            </span>

                                            <div className="min-w-0">
                                                <p className="text-xs text-gray-400">
                                                    {item.label}
                                                </p>
                                                <p className="mt-0.5 text-sm font-medium text-gray-700">
                                                    {item.value}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </>
                )}
            </Card>
        </div>
    );
}
