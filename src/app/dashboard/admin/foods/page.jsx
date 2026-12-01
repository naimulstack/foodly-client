"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Star, Utensils } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";
import SearchInput from "../../components/SearchInput";
import { formatCurrency } from "../../components/format";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminFoodsPage() {
    const [foods, setFoods] = useState([]);
    const [status, setStatus] = useState("loading");
    const [reloadKey, setReloadKey] = useState(0);
    const [query, setQuery] = useState("");

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                const response = await fetch(`${API_URL}/foods`, {
                    cache: "no-store",
                });

                if (!response.ok) throw new Error("Failed to load foods");

                const data = await response.json();

                if (!active) return;

                setFoods(Array.isArray(data) ? data : []);
                setStatus("ready");
            } catch (error) {
                console.error("Foods error:", error);

                if (active) setStatus("error");
            }
        })();

        return () => {
            active = false;
        };
    }, [reloadKey]);

    const search = query.trim().toLowerCase();

    const filtered = foods.filter((food) =>
        [food.name, food.category, food.foodType]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(search)
    );

    return (
        <div>
            <PageHeader
                eyebrow="Marketplace"
                title="Foods"
                description="Every food item available across all restaurants."
                action={
                    <span className="rounded-xl bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-600">
                        {status === "ready"
                            ? `${foods.length} items`
                            : "Loading..."}
                    </span>
                }
            />

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <SearchInput
                    value={query}
                    onChange={setQuery}
                    placeholder="Search foods..."
                />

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
                        className={status === "loading" ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {status === "error" && (
                <div className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    Could not load foods from the API. Please try again.
                </div>
            )}

            {status === "loading" && (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                        >
                            <div className="h-36 animate-pulse rounded-xl bg-gray-100" />
                            <div className="mt-4 h-4 w-32 animate-pulse rounded bg-gray-100" />
                            <div className="mt-2 h-3 w-20 animate-pulse rounded bg-gray-100" />
                        </div>
                    ))}
                </div>
            )}

            {status === "ready" && filtered.length === 0 && (
                <EmptyState
                    icon={Utensils}
                    title={search ? "No matching foods" : "No foods yet"}
                    description={
                        search
                            ? "Try a different food name or category."
                            : "Foods added by restaurants will appear here."
                    }
                />
            )}

            {status === "ready" && filtered.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filtered.map((food) => {
                        const price = food.discountPrice ?? food.price;

                        return (
                            <article
                                key={food._id ?? food.name}
                                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:border-green-200 hover:shadow-md"
                            >
                                <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                                    {food.image ? (
                                        <img
                                            src={food.image}
                                            alt={food.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-gray-300">
                                            <Utensils size={28} />
                                        </div>
                                    )}

                                    <span
                                        className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                            food.isAvailable === false
                                                ? "bg-gray-900/80 text-white"
                                                : "bg-white/90 text-green-700"
                                        }`}
                                    >
                                        {food.isAvailable === false
                                            ? "Unavailable"
                                            : "Available"}
                                    </span>
                                </div>

                                <div className="p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate font-semibold text-gray-800">
                                                {food.name}
                                            </h3>

                                            <p className="mt-0.5 truncate text-xs text-gray-400">
                                                {food.category} &middot;{" "}
                                                {food.foodType || "Regular"}
                                            </p>
                                        </div>

                                        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-amber-600">
                                            <Star
                                                size={13}
                                                className="fill-amber-400 text-amber-400"
                                            />
                                            {food.rating ?? "\u2014"}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex items-end justify-between gap-3">
                                        <div>
                                            <span className="text-lg font-extrabold text-gray-900">
                                                {formatCurrency(price)}
                                            </span>

                                            {food.discountPrice &&
                                                food.price &&
                                                food.discountPrice <
                                                    food.price && (
                                                    <span className="ml-2 text-sm text-gray-400 line-through">
                                                        {formatCurrency(
                                                            food.price
                                                        )}
                                                    </span>
                                                )}
                                        </div>

                                        <span className="text-xs text-gray-400">
                                            Stock {food.stock ?? 0}
                                        </span>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
