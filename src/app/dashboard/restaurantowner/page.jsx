"use client";

import Link from "next/link";
import {
    ArrowRight,
    ChartNoAxesCombined,
    Clock,
    MapPin,
    Phone,
    ShoppingBag,
    Star,
    Store,
    Utensils,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import StatGrid from "../components/StatGrid";
import useCollection from "../components/useCollection";
import { initials } from "../components/format";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { buttonVariants } from "../../../components/ui/button";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "../../../components/ui/avatar";
import { Skeleton } from "../../../components/ui/skeleton";

const quickLinks = [
    {
        title: "Menu",
        description: "Manage dishes and prices",
        href: "/dashboard/restaurantowner/menu",
        icon: Utensils,
    },
    {
        title: "Orders",
        description: "Follow incoming orders",
        href: "/dashboard/restaurantowner/orders",
        icon: ShoppingBag,
    },
    {
        title: "Reviews",
        description: "Read customer feedback",
        href: "/dashboard/restaurantowner/reviews",
        icon: Star,
    },
    {
        title: "Analytics",
        description: "See how you are doing",
        href: "/dashboard/restaurantowner/analytics",
        icon: ChartNoAxesCombined,
    },
];

export default function RestaurantOwnerDashboardPage() {
    const { items: restaurants, loading } = useCollection("/restaurants");
    const { items: foods } = useCollection("/foods");
    const { items: reviews } = useCollection("/reviews");

    const restaurant = restaurants[0];

    const stats = [
        {
            label: "Menu items",
            value: foods.length,
            hint: "Listed on Foodly",
            icon: Utensils,
            tone: "orange",
        },
        {
            label: "Reviews",
            value: reviews.length,
            hint: "Customer feedback",
            icon: Star,
            tone: "purple",
        },
        {
            label: "Avg. rating",
            value: restaurant?.rating ?? "\u2014",
            hint: "Your outlet",
            icon: ChartNoAxesCombined,
            tone: "blue",
        },
        {
            label: "Open now",
            value: restaurant?.isOpen ? "Yes" : "No",
            hint: restaurant?.openingHours ?? "\u2014",
            icon: Store,
            tone: "green",
        },
    ];

    const latestReviews = [...reviews]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

    return (
        <div>
            <PageHeader
                eyebrow="Restaurant"
                title={restaurant?.name ?? "My Restaurant"}
                description="Run your storefront, menu and customer experience."
                action={
                    <Link
                        href="/dashboard/restaurantowner/menu"
                        className={buttonVariants({
                            className:
                                "h-9 bg-[#16A34A] px-4 text-white hover:bg-green-700",
                        })}
                    >
                        Open menu
                        <ArrowRight size={16} />
                    </Link>
                }
            />

            <StatGrid stats={stats} loading={loading} />

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="border border-gray-100 bg-white ring-0 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Storefront</CardTitle>
                        <CardDescription>
                            How customers see your restaurant.
                        </CardDescription>

                        <CardAction>
                            <Link
                                href="/dashboard/restaurantowner/restaurant"
                                className="text-sm font-semibold text-[#16A34A] hover:text-green-700"
                            >
                                Details
                            </Link>
                        </CardAction>
                    </CardHeader>

                    <CardContent>
                        {loading ? (
                            <Skeleton className="h-40 w-full bg-gray-100" />
                        ) : (
                            <div className="flex flex-col gap-5 sm:flex-row">
                                <img
                                    src={restaurant?.image}
                                    alt={restaurant?.name}
                                    className="h-36 w-full rounded-xl object-cover sm:w-52"
                                />

                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-lg font-bold text-gray-800">
                                            {restaurant?.name}
                                        </h3>

                                        <Badge
                                            className={
                                                restaurant?.isOpen
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-500"
                                            }
                                        >
                                            {restaurant?.isOpen
                                                ? "Open"
                                                : "Closed"}
                                        </Badge>
                                    </div>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {restaurant?.description}
                                    </p>

                                    <div className="mt-3 space-y-1.5 text-sm text-gray-500">
                                        <p className="flex items-center gap-2">
                                            <MapPin size={15} />
                                            {restaurant?.address}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <Phone size={15} />
                                            {restaurant?.phone}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <Clock size={15} />
                                            {restaurant?.openingHours}
                                        </p>
                                    </div>

                                    <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-amber-600">
                                        <Star
                                            size={15}
                                            className="fill-amber-400 text-amber-400"
                                        />
                                        {restaurant?.rating}
                                        <span className="font-normal text-gray-400">
                                            ({restaurant?.totalReviews} reviews)
                                        </span>
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="border border-gray-100 bg-white ring-0">
                    <CardHeader>
                        <CardTitle>Quick actions</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-2">
                        {quickLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-green-200 hover:bg-green-50"
                                >
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
                                        <Icon size={17} />
                                    </span>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-gray-700">
                                            {link.title}
                                        </p>
                                        <p className="truncate text-xs text-gray-400">
                                            {link.description}
                                        </p>
                                    </div>

                                    <ArrowRight
                                        size={15}
                                        className="ml-auto text-gray-300"
                                    />
                                </Link>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>

            <Card className="mt-6 border border-gray-100 bg-white ring-0">
                <CardHeader>
                    <CardTitle>Recent reviews</CardTitle>
                    <CardDescription>
                        What diners are saying about you.
                    </CardDescription>
                </CardHeader>

                <CardContent className="grid gap-4 lg:grid-cols-3">
                    {latestReviews.map((review) => (
                        <div
                            key={review._id}
                            className="rounded-xl border border-gray-100 p-4"
                        >
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage
                                        src={review.image}
                                        alt={review.name}
                                    />
                                    <AvatarFallback>
                                        {initials(review.name)}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-gray-800">
                                        {review.name}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        {review.foodName}
                                    </p>
                                </div>

                                <Badge className="ml-auto bg-amber-50 text-amber-600">
                                    <Star
                                        size={12}
                                        className="fill-amber-400 text-amber-400"
                                    />
                                    {review.rating}
                                </Badge>
                            </div>

                            <p className="mt-3 line-clamp-3 text-sm text-gray-600">
                                {review.comment}
                            </p>
                        </div>
                    ))}

                    {latestReviews.length === 0 && (
                        <p className="text-sm text-gray-500">
                            No reviews yet.
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
