
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Search,
    Star,
    Clock,
    Truck,
    MapPin,
    Utensils,
    ArrowRight,
    SlidersHorizontal,
    Store,
} from "lucide-react";

export default function RestaurantsPage() {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("popular");
    const [openNow, setOpenNow] = useState(false);

    useEffect(() => {
        fetch("http://localhost:5000/restaurants")
            .then((res) => res.json())
            .then((data) => {
                setRestaurants(data);
                setLoading(false);
            });
    }, []);

    const categories = [
        "All",
        ...new Set(restaurants.map((restaurant) => restaurant.category)),
    ];

    const filteredRestaurants = restaurants
        .filter((restaurant) =>
            restaurant.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter((restaurant) =>
            selectedCategory === "All"
                ? true
                : restaurant.category === selectedCategory
        )
        .filter((restaurant) =>
            openNow ? restaurant.isOpen === true : true
        )
        .sort((a, b) => {
            if (sortBy === "rating") {
                return (b.rating || 0) - (a.rating || 0);
            }

            if (sortBy === "name") {
                return a.name.localeCompare(b.name);
            }

            if (sortBy === "delivery") {
                return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
            }

            return 0;
        });

    return (
        <main className="min-h-screen bg-[#F8FAFC]">

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 via-white to-orange-50 px-4 py-16 sm:px-6 lg:px-10">
                <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                            <Utensils size={16} />
                            Discover Delicious Food
                        </span>

                        <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
                            Find Your
                            <span className="text-[#16A34A]"> Favorite </span>
                            Restaurants
                        </h1>

                        <p className="mt-5 max-w-lg leading-7 text-gray-500">
                            Explore amazing restaurants, discover delicious
                            meals and enjoy your favorite food delivered
                            right to your doorstep.
                        </p>

                        <div className="mt-8 flex items-center gap-5 text-sm text-gray-600">
                            <span className="flex items-center gap-2">
                                <Truck className="text-[#16A34A]" size={19} />
                                Fast Delivery
                            </span>

                            <span className="flex items-center gap-2">
                                <Star className="fill-orange-400 text-orange-400" size={19} />
                                Top Restaurants
                            </span>
                        </div>
                    </div>

                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000"
                            alt="Restaurant"
                            className="h-64 w-full rounded-3xl object-cover shadow-xl sm:h-80"
                        />
                    </div>

                </div>
            </section>

            {/* Restaurants Section */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">

                <div className="mb-8">
                    <p className="font-semibold text-[#16A34A]">
                        EXPLORE FOODLY
                    </p>

                    <h2 className="mt-2 text-3xl font-extrabold text-[#1F2937] sm:text-4xl">
                        Explore Restaurants
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Find the perfect place for your next delicious meal.
                    </p>
                </div>

                {/* Search and Sort */}
                <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">

                    <div className="relative flex-1">
                        <Search
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search restaurants..."
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 outline-none focus:border-[#16A34A]"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <SlidersHorizontal size={20} className="text-gray-500" />

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 outline-none sm:w-52"
                        >
                            <option value="popular">Default Sorting</option>
                            <option value="rating">Highest Rating</option>
                            <option value="delivery">Fastest Delivery</option>
                            <option value="name">Name: A to Z</option>
                        </select>
                    </div>
                </div>

                {/* Categories */}
                <div className="mt-8">
                    <h3 className="mb-4 text-lg font-bold text-[#1F2937]">
                        Food Categories
                    </h3>

                    <div className="flex gap-3 overflow-x-auto pb-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`shrink-0 rounded-full px-6 py-3 text-sm font-semibold ${
                                    selectedCategory === category
                                        ? "bg-[#16A34A] text-white"
                                        : "border border-gray-200 bg-white text-gray-600 hover:text-[#16A34A]"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Restaurant Count */}
                <div className="mt-8 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-[#1F2937]">
                            All Restaurants
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            {filteredRestaurants.length} restaurants found
                        </p>
                    </div>

                    <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                            type="checkbox"
                            checked={openNow}
                            onChange={(e) => setOpenNow(e.target.checked)}
                            className="accent-[#16A34A]"
                        />
                        Open Now
                    </label>
                </div>

                {/* Loading */}
                {loading && (
                    <p className="py-16 text-center text-gray-500">
                        Loading restaurants...
                    </p>
                )}

                {/* Restaurant Cards */}
                {!loading && filteredRestaurants.length > 0 && (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {filteredRestaurants.map((restaurant) => (
                            <div
                                key={restaurant._id}
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative h-52 overflow-hidden bg-gray-100">
                                    <img
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    <span
                                        className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${
                                            restaurant.isOpen
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-600"
                                        }`}
                                    >
                                        {restaurant.isOpen ? "Open Now" : "Closed"}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-xl font-bold text-[#1F2937] group-hover:text-[#16A34A]">
                                                {restaurant.name}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {restaurant.category}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1.5">
                                            <Star size={15} className="fill-orange-400 text-orange-400" />

                                            <span className="text-sm font-bold">
                                                {restaurant.rating || "New"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center gap-4 border-t border-gray-100 pt-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={16} className="text-[#16A34A]" />
                                            {restaurant.deliveryTime || "N/A"}
                                        </span>

                                        <span className="flex items-center gap-1.5">
                                            <Truck size={16} className="text-[#16A34A]" />
                                            ৳{restaurant.deliveryFee ?? 0}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-2">
                                        <span className="flex items-center gap-1 text-xs text-gray-400">
                                            <MapPin size={14} />
                                            {restaurant.address || "Location unavailable"}
                                        </span>

                                        <Link
                                            href={`/restaurants/${restaurant._id}`}
                                            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                                        >
                                            View Menu
                                            <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* Empty State */}
                {!loading && filteredRestaurants.length === 0 && (
                    <div className="mt-12 rounded-3xl bg-white px-5 py-16 text-center shadow-sm">
                        <Store size={40} className="mx-auto text-[#16A34A]" />

                        <h3 className="mt-5 text-2xl font-bold text-[#1F2937]">
                            No Restaurants Found
                        </h3>

                        <p className="mt-2 text-gray-500">
                            Try searching with a different name or category.
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("All");
                                setOpenNow(false);
                                setSortBy("popular");
                            }}
                            className="mt-6 rounded-xl bg-[#16A34A] px-6 py-3 font-semibold text-white"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

            </section>

            {/* Become a Vendor */}
            <section className="px-4 pb-16 sm:px-6 lg:px-10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl bg-[#16A34A] p-8 text-center sm:p-12 md:flex-row md:text-left">

                    <div>
                        <p className="font-semibold text-green-100">
                            GROW WITH FOODLY
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                            Own a Restaurant?
                            <br />
                            Join Foodly Today!
                        </h2>

                        <p className="mt-4 max-w-xl leading-7 text-green-50">
                            Reach more customers, grow your business and
                            make your restaurant part of the Foodly family.
                        </p>
                    </div>

                    <Link
                        href="/become-vendor"
                        className="flex shrink-0 items-center gap-2 rounded-xl bg-[#FF6B00] px-7 py-4 font-bold text-white hover:bg-orange-600"
                    >
                        Become a Vendor
                        <ArrowRight size={19} />
                    </Link>

                </div>
            </section>

        </main>
    );
}
