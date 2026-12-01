
"use client";

import { useEffect, useState } from "react";
import {
    Beef,
    CakeSlice,
    Coffee,
    Drumstick,
    Pizza,
    Salad,
    Sandwich,
    Tags,
    Utensils,
    UtensilsCrossed,
    TrendingUp,
    Package,
    ChartNoAxesCombined,
    Award,
    ArrowUpRight,
    UtensilsCrossed as FoodIcon,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";

const API_URL = "http://localhost:5000";

const iconMap = {
    pizza: Pizza,
    sandwich: Sandwich,
    beef: Beef,
    utensils: Utensils,
    drumstick: Drumstick,
    "cake-slice": CakeSlice,
    coffee: Coffee,
    salad: Salad,
};

const tones = [
    "bg-orange-50 text-orange-600",
    "bg-green-50 text-green-700",
    "bg-amber-50 text-amber-600",
    "bg-red-50 text-red-500",
    "bg-blue-50 text-blue-600",
    "bg-purple-50 text-purple-600",
    "bg-cyan-50 text-cyan-600",
    "bg-lime-50 text-lime-600",
];

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch(`${API_URL}/categories`).then((res) => res.json()),
            fetch(`${API_URL}/foods`).then((res) => res.json()),
        ]).then(([categoriesData, foodsData]) => {
            setCategories(categoriesData);
            setFoods(foodsData);
            setLoading(false);
        });
    }, []);

    const foodCount = (categoryName) =>
        foods.filter(
            (food) =>
                food.category?.toLowerCase() ===
                categoryName?.toLowerCase()
        ).length;

    const totalFoods = foods.length;

    const averageFoods = categories.length
        ? (totalFoods / categories.length).toFixed(1)
        : 0;

    const popularCategory = categories.reduce(
        (popular, category) =>
            foodCount(category.name) > foodCount(popular?.name)
                ? category
                : popular,
        categories[0]
    );

    const getPercentage = (categoryName) =>
        totalFoods
            ? Math.round((foodCount(categoryName) / totalFoods) * 100)
            : 0;

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Marketplace Management"
                title="Categories"
                description="Monitor food categories, explore food distribution, and manage your marketplace."
            />

            {/* Overview Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="rounded-xl bg-green-50 p-3 text-green-600">
                            <Tags size={23} />
                        </div>
                        <span className="text-xs font-medium text-green-600">
                            Categories
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-gray-500">
                        Total Categories
                    </p>
                    <h2 className="mt-1 text-3xl font-bold text-gray-900">
                        {loading ? "..." : categories.length}
                    </h2>
                    <p className="mt-2 text-xs text-gray-400">
                        Available food categories
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                            <UtensilsCrossed size={23} />
                        </div>
                        <span className="text-xs font-medium text-orange-600">
                            Foods
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-gray-500">
                        Total Foods
                    </p>
                    <h2 className="mt-1 text-3xl font-bold text-gray-900">
                        {loading ? "..." : totalFoods}
                    </h2>
                    <p className="mt-2 text-xs text-gray-400">
                        Foods available in database
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <ChartNoAxesCombined size={23} />
                        </div>
                        <span className="text-xs font-medium text-blue-600">
                            Average
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-gray-500">
                        Foods per Category
                    </p>
                    <h2 className="mt-1 text-3xl font-bold text-gray-900">
                        {loading ? "..." : averageFoods}
                    </h2>
                    <p className="mt-2 text-xs text-gray-400">
                        Average food distribution
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                            <Award size={23} />
                        </div>
                        <span className="text-xs font-medium text-purple-600">
                            Top Category
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-gray-500">
                        Most Popular
                    </p>
                    <h2 className="mt-1 truncate text-2xl font-bold text-gray-900">
                        {loading ? "..." : popularCategory?.name || "N/A"}
                    </h2>
                    <p className="mt-2 text-xs text-gray-400">
                        {loading
                            ? "Loading..."
                            : `${popularCategory ? foodCount(popularCategory.name) : 0} foods in this category`}
                    </p>
                </div>
            </div>

            {/* Category Distribution */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            Food Distribution
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Food count across all categories
                        </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-3 text-green-600">
                        <ChartNoAxesCombined size={22} />
                    </div>
                </div>

                {loading ? (
                    <div className="h-32 animate-pulse rounded-xl bg-gray-100" />
                ) : categories.length === 0 ? (
                    <p className="text-sm text-gray-400">
                        No category data available.
                    </p>
                ) : (
                    <div className="space-y-5">
                        {categories.map((category, index) => (
                            <div key={category._id}>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-700">
                                        {category.name}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-900">
                                        {foodCount(category.name)} Foods
                                        <span className="ml-2 text-gray-400">
                                            ({getPercentage(category.name)}%)
                                        </span>
                                    </span>
                                </div>

                                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                                    <div
                                        className={`h-full rounded-full ${
                                            [
                                                "bg-orange-500",
                                                "bg-green-500",
                                                "bg-amber-500",
                                                "bg-red-500",
                                                "bg-blue-500",
                                                "bg-purple-500",
                                                "bg-cyan-500",
                                                "bg-lime-500",
                                            ][index % 8]
                                        }`}
                                        style={{
                                            width: `${getPercentage(category.name)}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* All Categories */}
            <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            All Categories
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Explore all available food categories
                        </p>
                    </div>

                    <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        {categories.length} Categories
                    </span>
                </div>

                {loading ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                            <div
                                key={item}
                                className="h-56 animate-pulse rounded-2xl border border-gray-100 bg-white"
                            />
                        ))}
                    </div>
                ) : categories.length === 0 ? (
                    <EmptyState
                        icon={Tags}
                        title="No categories found"
                        description="Your categories will appear here once you add them."
                    />
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {categories.map((category, index) => {
                            const Icon =
                                iconMap[category.icon?.toLowerCase()] ||
                                Utensils;

                            const count = foodCount(category.name);
                            const isPopular =
                                popularCategory?._id === category._id;

                            return (
                                <div
                                    key={category._id}
                                    className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                                >
                                    <div className="flex items-start justify-between">
                                        <div
                                            className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                                                tones[index % tones.length]
                                            }`}
                                        >
                                            <Icon size={27} />
                                        </div>

                                        {isPopular ? (
                                            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
                                                <Award size={13} />
                                                Popular
                                            </span>
                                        ) : (
                                            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                                Active
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="mt-5 text-lg font-bold text-gray-900">
                                        {category.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-400">
                                        {category.slug || "Food category"}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Total Foods
                                            </p>
                                            <p className="mt-1 text-xl font-bold text-gray-900">
                                                {count}
                                            </p>
                                        </div>

                                        <div
                                            className={`flex items-center gap-1 text-sm font-medium ${
                                                count > 0
                                                    ? "text-green-600"
                                                    : "text-gray-400"
                                            }`}
                                        >
                                            <Package size={16} />
                                            <span>
                                                {count > 0
                                                    ? "Available"
                                                    : "No Foods"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-xs text-gray-400">
                                            {getPercentage(category.name)}% of
                                            total foods
                                        </span>

                                        <ArrowUpRight
                                            size={17}
                                            className="text-gray-300 transition group-hover:text-green-600"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
