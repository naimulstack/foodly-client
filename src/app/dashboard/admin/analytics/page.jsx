"use client";

import { useEffect, useState } from "react";
import {
    MessageSquareText,
    RefreshCw,
    Star,
    Store,
    Tags,
    Utensils,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { formatCurrency } from "../../components/format";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getJson(path) {
    const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });

    if (!response.ok) throw new Error(`Request failed: ${path}`);

    return response.json();
}

const average = (list, key) =>
    list.length
        ? list.reduce((total, item) => total + (Number(item[key]) || 0), 0) /
          list.length
        : 0;

export default function AdminAnalyticsPage() {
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
                console.error("Analytics error:", error);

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

    const loading = status === "loading";
    const failed = status === "error";

    const openRestaurants = restaurants.filter(
        (restaurant) => restaurant.isOpen
    ).length;

    const categoryStats = categories
        .map((category) => ({
            name: category.name,
            count: foods.filter((food) => food.category === category.name)
                .length,
        }))
        .sort((a, b) => b.count - a.count);

    const maxCategoryCount = Math.max(
        ...categoryStats.map((item) => item.count),
        1
    );

    const stats = [
        {
            label: "Restaurants",
            value: restaurants.length,
            icon: Store,
            tone: "green",
            hint: `${openRestaurants} open right now`,
        },
        {
            label: "Foods",
            value: foods.length,
            icon: Utensils,
            tone: "orange",
            hint: "Across all menus",
        },
        {
            label: "Categories",
            value: categories.length,
            icon: Tags,
            tone: "blue",
            hint: "Browsable sections",
        },
        {
            label: "Reviews",
            value: reviews.length,
            icon: MessageSquareText,
            tone: "purple",
            hint: "Customer feedback",
        },
    ];

    return (
        <div>
            <PageHeader
                eyebrow="Insights"
                title="Analytics"
                description="A quick read on marketplace size, quality and coverage."
                action={
                    <button
                        type="button"
                        onClick={() => {
                            setStatus("loading");
                            setReloadKey((key) => key + 1);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        <RefreshCw
                            size={15}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                }
            />

            {failed && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    Could not load analytics data. Make sure the API server is
                    running.
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard
                        key={stat.label}
                        label={stat.label}
                        value={failed ? "\u2014" : stat.value}
                        hint={stat.hint}
                        icon={stat.icon}
                        tone={stat.tone}
                        loading={loading}
                    />
                ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                {/* Foods per category */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-800">
                        Foods per category
                    </h3>
                    <p className="text-sm text-gray-500">
                        How the menu is distributed across categories.
                    </p>

                    <div className="mt-5 space-y-4">
                        {loading &&
                            Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="h-3 w-28 animate-pulse rounded bg-gray-100" />
                                    <div className="h-2 w-full animate-pulse rounded-full bg-gray-100" />
                                </div>
                            ))}

                        {!loading &&
                            categoryStats.map((stat) => (
                                <div key={stat.name}>
                                    <div className="mb-1.5 flex items-center justify-between text-sm">
                                        <span className="font-medium text-gray-700">
                                            {stat.name}
                                        </span>

                                        <span className="text-gray-400">
                                            {stat.count}{" "}
                                            {stat.count === 1
                                                ? "item"
                                                : "items"}
                                        </span>
                                    </div>

                                    <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-green-500 to-lime-400"
                                            style={{
                                                width: `${
                                                    (stat.count /
                                                        maxCategoryCount) *
                                                    100
                                                }%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}

                        {!loading && categoryStats.length === 0 && (
                            <p className="py-8 text-center text-sm text-gray-500">
                                No category data available.
                            </p>
                        )}
                    </div>
                </section>

                {/* Marketplace health */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="text-lg font-bold text-gray-800">
                        Marketplace health
                    </h3>
                    <p className="text-sm text-gray-500">
                        Quality and availability at a glance.
                    </p>

                    <div className="mt-5 space-y-4">
                        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                            <span className="text-sm text-gray-500">
                                Open restaurants
                            </span>
                            <span className="text-sm font-bold text-gray-800">
                                {loading
                                    ? "\u2014"
                                    : `${openRestaurants} / ${restaurants.length}`}
                            </span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                            <span className="text-sm text-gray-500">
                                Avg. restaurant rating
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm font-bold text-gray-800">
                                {loading
                                    ? "\u2014"
                                    : average(
                                          restaurants,
                                          "rating"
                                      ).toFixed(1)}
                                <Star
                                    size={14}
                                    className="fill-amber-400 text-amber-400"
                                />
                            </span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                            <span className="text-sm text-gray-500">
                                Avg. review rating
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm font-bold text-gray-800">
                                {loading
                                    ? "\u2014"
                                    : average(reviews, "rating").toFixed(1)}
                                <Star
                                    size={14}
                                    className="fill-amber-400 text-amber-400"
                                />
                            </span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                            <span className="text-sm text-gray-500">
                                Avg. food price
                            </span>
                            <span className="text-sm font-bold text-gray-800">
                                {loading
                                    ? "\u2014"
                                    : formatCurrency(
                                          average(foods, "discountPrice") ||
                                              average(foods, "price")
                                      )}
                            </span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                            <span className="text-sm text-gray-500">
                                Available foods
                            </span>
                            <span className="text-sm font-bold text-gray-800">
                                {loading
                                    ? "\u2014"
                                    : `${
                                          foods.filter(
                                              (food) =>
                                                  food.isAvailable !== false
                                          ).length
                                      } / ${foods.length}`}
                            </span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
