"use client";

import { useEffect, useState } from "react";
import {
    MapPin,
    Phone,
    RefreshCw,
    Star,
    Store,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";
import SearchInput from "../../components/SearchInput";
import { formatCurrency } from "../../components/format";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminRestaurantsPage() {
    const [restaurants, setRestaurants] = useState([]);
    const [status, setStatus] = useState("loading");
    const [reloadKey, setReloadKey] = useState(0);
    const [query, setQuery] = useState("");

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                const response = await fetch(`${API_URL}/restaurants`, {
                    cache: "no-store",
                });

                if (!response.ok) throw new Error("Failed to load restaurants");

                const data = await response.json();

                if (!active) return;

                setRestaurants(Array.isArray(data) ? data : []);
                setStatus("ready");
            } catch (error) {
                console.error("Restaurants error:", error);

                if (active) setStatus("error");
            }
        })();

        return () => {
            active = false;
        };
    }, [reloadKey]);

    const search = query.trim().toLowerCase();

    const filtered = restaurants.filter((restaurant) =>
        [restaurant.name, restaurant.category, restaurant.address]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(search)
    );

    return (
        <div>
            <PageHeader
                eyebrow="Marketplace"
                title="Restaurants"
                description="All partner restaurants listed on Foodly."
                action={
                    <span className="rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700">
                        {status === "ready"
                            ? `${restaurants.length} outlets`
                            : "Loading..."}
                    </span>
                }
            />

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <SearchInput
                    value={query}
                    onChange={setQuery}
                    placeholder="Search restaurants..."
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
                    Could not load restaurants from the API. Please try again.
                </div>
            )}

            {status === "loading" && (
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 border-b border-gray-100 p-4 last:border-0"
                        >
                            <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-40 animate-pulse rounded bg-gray-100" />
                                <div className="h-3 w-56 animate-pulse rounded bg-gray-100" />
                            </div>
                            <div className="h-3 w-16 animate-pulse rounded bg-gray-100" />
                        </div>
                    ))}
                </div>
            )}

            {status === "ready" && filtered.length === 0 && (
                <EmptyState
                    icon={Store}
                    title={search ? "No matching restaurants" : "No restaurants yet"}
                    description={
                        search
                            ? "Try a different name, category or address."
                            : "Restaurants added to the marketplace will appear here."
                    }
                />
            )}

            {status === "ready" && filtered.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                                <tr>
                                    <th className="px-4 py-3 font-semibold">
                                        Restaurant
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Category
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Rating
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Delivery
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {filtered.map((restaurant) => (
                                    <tr
                                        key={
                                            restaurant._id ?? restaurant.name
                                        }
                                        className="transition hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-gray-400">
                                                    {restaurant.image ? (
                                                        <img
                                                            src={
                                                                restaurant.image
                                                            }
                                                            alt={restaurant.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <Store size={18} />
                                                    )}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="font-semibold text-gray-800">
                                                        {restaurant.name}
                                                    </p>

                                                    <p className="flex items-center gap-1 text-xs text-gray-400">
                                                        <MapPin size={12} />
                                                        {restaurant.address ||
                                                            "No address"}
                                                    </p>

                                                    {restaurant.phone && (
                                                        <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                                                            <Phone size={12} />
                                                            {restaurant.phone}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-4 py-3 text-gray-600">
                                            {restaurant.category || "\u2014"}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                                                <Star
                                                    size={13}
                                                    className="fill-amber-400 text-amber-400"
                                                />
                                                {restaurant.rating ?? "\u2014"}
                                            </span>

                                            <span className="ml-1 text-xs text-gray-400">
                                                ({restaurant.totalReviews ?? 0})
                                            </span>
                                        </td>

                                        <td className="px-4 py-3 text-gray-600">
                                            {restaurant.deliveryTime || "\u2014"}

                                            <span className="block text-xs text-gray-400">
                                                Fee{" "}
                                                {formatCurrency(
                                                    restaurant.deliveryFee
                                                )}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                    restaurant.isOpen
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-gray-100 text-gray-500"
                                                }`}
                                            >
                                                <span
                                                    className={`h-1.5 w-1.5 rounded-full ${
                                                        restaurant.isOpen
                                                            ? "bg-green-500"
                                                            : "bg-gray-400"
                                                    }`}
                                                />
                                                {restaurant.isOpen
                                                    ? "Open"
                                                    : "Closed"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
