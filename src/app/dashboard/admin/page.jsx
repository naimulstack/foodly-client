"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    ChartNoAxesCombined,
    RefreshCw,
    ShoppingBag,
    Star,
    Store,
    Tags,
    Utensils,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { formatDate, initials } from "../components/format";
import { useSession } from "../../../lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getJson(path) {
    const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`Request failed: ${path}`);
    }

    return response.json();
}

function Stars({ value = 0 }) {
    return (
        <span className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={13}
                    className={
                        star <= Math.round(value)
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-200"
                    }
                />
            ))}
        </span>
    );
}

const quickActions = [
    {
        title: "Manage restaurants",
        href: "/dashboard/admin/restaurants",
        icon: Store,
    },
    {
        title: "Manage foods",
        href: "/dashboard/admin/foods",
        icon: Utensils,
    },
    {
        title: "Review orders",
        href: "/dashboard/admin/orders",
        icon: ShoppingBag,
    },
    {
        title: "Read reviews",
        href: "/dashboard/admin/reviews",
        icon: Star,
    },
];

export default function AdminDashboard() {
    const { data: session } = useSession();
    const firstName = session?.user?.name?.split(" ")?.[0];

    const [data, setData] = useState(null);
    const [status, setStatus] = useState("loading");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                const [restaurants, foods, categories, reviews] =
                    await Promise.all([
                        getJson("/restaurants"),
                        getJson("/foods"),
                        getJson("/categories"),
                        getJson("/reviews"),
                    ]);

                if (!active) return;

                setData({
                    restaurants: Array.isArray(restaurants)
                        ? restaurants
                        : [],
                    foods: Array.isArray(foods) ? foods : [],
                    categories: Array.isArray(categories)
                        ? categories
                        : [],
                    reviews: Array.isArray(reviews) ? reviews : [],
                });
                setStatus("ready");
            } catch (error) {
                console.error("Admin overview error:", error);

                if (active) setStatus("error");
            }
        })();

        return () => {
            active = false;
        };
    }, [reloadKey]);

    const restaurants = data?.restaurants ?? [];
    const foods = data?.foods ?? [];
    const categories = data?.categories ?? [];
    const reviews = data?.reviews ?? [];

    const recentReviews = [...reviews]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4);

    const topRestaurants = [...restaurants]
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 4);

    const loading = status === "loading";
    const failed = status === "error";

    const counts = [
        {
            label: "Restaurants",
            value: restaurants.length,
            icon: Store,
            tone: "green",
            hint: "Partner outlets",
        },
        {
            label: "Foods",
            value: foods.length,
            icon: Utensils,
            tone: "orange",
            hint: "Menu items",
        },
        {
            label: "Categories",
            value: categories.length,
            icon: Tags,
            tone: "blue",
            hint: "Food categories",
        },
        {
            label: "Reviews",
            value: reviews.length,
            icon: Star,
            tone: "purple",
            hint: "Customer feedback",
        },
    ];

    return (
        <div>
            <PageHeader
                eyebrow="Overview"
                title={`Welcome back${firstName ? `, ${firstName}` : ""}!`}
                description="Here is a live snapshot of the Foodly marketplace."
                action={
                    <Link
                        href="/dashboard/admin/analytics"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                    >
                        <ChartNoAxesCombined size={17} />
                        View analytics
                    </Link>
                }
            />

            {failed && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    <span>
                        Could not load live marketplace data. Make sure the API
                        server is running.
                    </span>

                    <button
                        type="button"
                        onClick={() => {
                            setStatus("loading");
                            setReloadKey((key) => key + 1);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-red-600 shadow-sm transition hover:bg-red-100"
                    >
                        <RefreshCw size={14} />
                        Retry
                    </button>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {counts.map((item) => (
                    <StatCard
                        key={item.label}
                        label={item.label}
                        value={failed ? "\u2014" : item.value}
                        hint={item.hint}
                        icon={item.icon}
                        tone={item.tone}
                        loading={loading}
                    />
                ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                {/* Recent reviews */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <h3 className="text-lg font-bold text-gray-800">
                                Recent reviews
                            </h3>
                            <p className="text-sm text-gray-500">
                                What customers are saying right now.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/admin/reviews"
                            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#16A34A] hover:text-green-700"
                        >
                            View all
                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="mt-4 divide-y divide-gray-100">
                        {loading &&
                            Array.from({ length: 4 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="flex gap-3 py-4"
                                >
                                    <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-gray-100" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 w-32 animate-pulse rounded bg-gray-100" />
                                        <div className="h-3 w-24 animate-pulse rounded bg-gray-100" />
                                        <div className="h-3 w-full animate-pulse rounded bg-gray-100" />
                                    </div>
                                </div>
                            ))}

                        {!loading && recentReviews.length === 0 && (
                            <p className="py-10 text-center text-sm text-gray-500">
                                No reviews yet.
                            </p>
                        )}

                        {!loading &&
                            recentReviews.map((review) => (
                                <article
                                    key={
                                        review._id ??
                                        `${review.name}-${review.createdAt}`
                                    }
                                    className="flex gap-3 py-4"
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-50 text-sm font-bold text-green-700">
                                        {review.image ? (
                                            <img
                                                src={review.image}
                                                alt={review.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            initials(review.name)
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                            <p className="text-sm font-semibold text-gray-800">
                                                {review.name}
                                            </p>

                                            <Stars value={review.rating} />
                                        </div>

                                        <p className="text-xs text-gray-400">
                                            {review.foodName} &middot;{" "}
                                            {formatDate(review.createdAt)}
                                        </p>

                                        <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                                            {review.comment}
                                        </p>
                                    </div>
                                </article>
                            ))}
                    </div>
                </section>

                <div className="space-y-6">
                    {/* Quick actions */}
                    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                        <h3 className="text-lg font-bold text-gray-800">
                            Quick actions
                        </h3>

                        <div className="mt-4 space-y-2">
                            {quickActions.map((action) => {
                                const Icon = action.icon;

                                return (
                                    <Link
                                        key={action.href}
                                        href={action.href}
                                        className="flex items-center gap-3 rounded-xl border border-gray-100 px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:border-green-200 hover:bg-green-50 hover:text-green-700"
                                    >
                                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
                                            <Icon size={16} />
                                        </span>

                                        {action.title}

                                        <ArrowRight
                                            size={15}
                                            className="ml-auto text-gray-300"
                                        />
                                    </Link>
                                );
                            })}
                        </div>
                    </section>

                    {/* Top rated */}
                    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                        <h3 className="text-lg font-bold text-gray-800">
                            Top rated restaurants
                        </h3>

                        <div className="mt-4 space-y-3">
                            {loading &&
                                Array.from({ length: 3 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="h-10 animate-pulse rounded-lg bg-gray-100"
                                    />
                                ))}

                            {!loading && topRestaurants.length === 0 && (
                                <p className="text-sm text-gray-500">
                                    No restaurants found.
                                </p>
                            )}

                            {!loading &&
                                topRestaurants.map((restaurant, index) => (
                                    <div
                                        key={
                                            restaurant._id ?? restaurant.name
                                        }
                                        className="flex items-center gap-3"
                                    >
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-xs font-bold text-amber-600">
                                            #{index + 1}
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold text-gray-800">
                                                {restaurant.name}
                                            </p>
                                            <p className="truncate text-xs text-gray-400">
                                                {restaurant.category}
                                            </p>
                                        </div>

                                        <span className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                                            <Star
                                                size={14}
                                                className="fill-amber-400 text-amber-400"
                                            />
                                            {restaurant.rating ?? "\u2014"}
                                        </span>
                                    </div>
                                ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
