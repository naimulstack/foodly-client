
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Search,
    Star,
    SlidersHorizontal,
    ShoppingBag,
    Flame,
    Plus,
    X,
    Utensils,
    ShoppingCart,
    Check,
} from "lucide-react";
import { useCart } from "../../app/context/CartContext";
import Navbar from "../components/navbar";

export default function FoodsPage() {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedType, setSelectedType] = useState("All");
    const [sortBy, setSortBy] = useState("popular");
    const [maxPrice, setMaxPrice] = useState(1000);
    const [selectedFood, setSelectedFood] = useState(null);

    const { addToCart, totalItems, isInCart } = useCart();

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/foods`)
            .then((res) => res.json())
            .then((data) => {
                setFoods(data);
                setLoading(false);
            });
    }, []);

    const handleAddToCart = (food) => {
        addToCart(food);
    };

    const categories = [
        "All",
        ...new Set(foods.map((food) => food.category).filter(Boolean)),
    ];

    const filteredFoods = foods
        .filter((food) =>
            food.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter((food) =>
            selectedCategory === "All"
                ? true
                : food.category === selectedCategory
        )
        .filter((food) =>
            selectedType === "All"
                ? true
                : food.foodType === selectedType
        )
        .filter((food) => food.price <= maxPrice)
        .sort((a, b) =>
            sortBy === "price-low" ? a.price - b.price :
                sortBy === "price-high" ? b.price - a.price :
                    sortBy === "rating" ? b.rating - a.rating :
                        sortBy === "popular" ? b.reviews - a.reviews : 0
        );

    const popularFoods = filteredFoods.filter((food) =>
        food.tags?.includes("Popular")
    );

    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />
            {/* Hero */}
            <section className="bg-gradient-to-r from-[#16A34A] to-[#15803D] px-4 py-16 text-white">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap items-center justify-between gap-5">
                        <div>
                            <p className="mb-3 font-semibold text-orange-200">
                                Discover Delicious Foods
                            </p>

                            <h1 className="text-4xl font-extrabold sm:text-5xl">
                                Explore All Foods
                            </h1>

                            <p className="mt-4 max-w-xl text-white/85">
                                Discover your favorite meals, explore delicious dishes and enjoy
                                fresh food delivered to your doorstep.
                            </p>
                        </div>

                        <Link
                            href="/cart"
                            className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-[#16A34A] shadow-lg transition hover:bg-orange-50"
                        >
                            <ShoppingCart size={21} />
                            My Cart
                            <span className="rounded-full bg-[#FF6B00] px-2.5 py-1 text-sm text-white">
                                {totalItems}
                            </span>
                        </Link>
                    </div>

                    <div className="relative mt-8 max-w-2xl">
                        <Search
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                            size={21}
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search burgers, pizza, biryani..."
                            className="w-full rounded-2xl bg-white py-4 pl-14 pr-5 text-gray-800 outline-none shadow-lg"
                        />
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* Categories */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-[#FF6B00]">
                                Food Categories
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-gray-900">
                                Browse Categories
                            </h2>
                        </div>

                        <Utensils className="text-[#16A34A]" size={28} />
                    </div>

                    <div className="flex gap-3 overflow-x-auto pb-3">
                        {categories.map((category) => (
                            <Link
                                key={category}
                                href={
                                    category === "All"
                                        ? "/foods"
                                        : `/foods/${category.toLowerCase().replace(/\s+/g, "-")}`
                                }
                                className="shrink-0 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:border-[#16A34A] hover:bg-[#16A34A] hover:text-white"
                            >
                                {category === "All" ? "All Foods" : category}
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Filters */}
                <section className="mt-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="mb-5 flex items-center gap-2">
                        <SlidersHorizontal size={20} className="text-[#FF6B00]" />
                        <h3 className="font-bold text-gray-900">Filter Foods</h3>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Food Type
                            </label>

                            <select
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#16A34A]"
                            >
                                <option value="All">All Types</option>
                                <option value="Veg">Vegetarian</option>
                                <option value="Non-Veg">Non-Vegetarian</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Sort By
                            </label>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#16A34A]"
                            >
                                <option value="popular">Most Popular</option>
                                <option value="rating">Highest Rated</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>

                        <div>
                            <div className="mb-2 flex justify-between">
                                <label className="text-sm font-semibold text-gray-700">
                                    Maximum Price
                                </label>

                                <span className="font-bold text-[#16A34A]">
                                    ৳{maxPrice}
                                </span>
                            </div>

                            <input
                                type="range"
                                min="100"
                                max="1000"
                                step="50"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-[#16A34A]"
                            />
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setSearch("");
                            setSelectedCategory("All");
                            setSelectedType("All");
                            setSortBy("popular");
                            setMaxPrice(1000);
                        }}
                        className="mt-5 text-sm font-semibold text-[#FF6B00] hover:underline"
                    >
                        Reset All Filters
                    </button>
                </section>

                {/* Popular Foods */}
                {popularFoods.length > 0 && selectedCategory === "All" && !search && (
                    <section className="mt-12">
                        <div className="mb-6">
                            <p className="font-semibold text-[#FF6B00]">
                                Customer Favorites
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-gray-900">
                                Popular Foods
                            </h2>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {popularFoods.slice(0, 3).map((food) => (
                                <FoodCard
                                    key={food._id}
                                    food={food}
                                    onDetails={() => setSelectedFood(food)}
                                    onAddToCart={() => handleAddToCart(food)}
                                    inCart={isInCart(food._id)}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* All Foods */}
                <section className="mt-12">
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="font-semibold text-[#FF6B00]">
                                Our Food Collection
                            </p>

                            <h2 className="mt-1 text-3xl font-bold text-gray-900">
                                All Delicious Foods
                            </h2>
                        </div>

                        <p className="text-sm text-gray-500">
                            {filteredFoods.length} Foods Found
                        </p>
                    </div>

                    {loading ? (
                        <div className="py-20 text-center font-semibold text-gray-500">
                            Loading delicious foods...
                        </div>
                    ) : filteredFoods.length === 0 ? (
                        <div className="rounded-2xl bg-white py-20 text-center">
                            <ShoppingBag size={45} className="mx-auto text-gray-300" />

                            <h3 className="mt-4 text-xl font-bold text-gray-800">
                                No Foods Found
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Try another search or change your filters.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredFoods.map((food) => (
                                <FoodCard
                                    key={food._id}
                                    food={food}
                                    onDetails={() => setSelectedFood(food)}
                                    onAddToCart={() => handleAddToCart(food)}
                                    inCart={isInCart(food._id)}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {/* Food Details Modal */}
            {selectedFood && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
                    <div className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white">

                        <button
                            onClick={() => setSelectedFood(null)}
                            className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 shadow"
                        >
                            <X size={22} />
                        </button>

                        <img
                            src={selectedFood.image}
                            alt={selectedFood.name}
                            className="h-64 w-full object-cover"
                        />

                        <div className="p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                                    {selectedFood.category}
                                </span>

                                <span className="flex items-center gap-1 font-semibold text-orange-500">
                                    <Star size={18} fill="currentColor" />
                                    {selectedFood.rating}
                                    <span className="text-sm text-gray-400">
                                        ({selectedFood.reviews} reviews)
                                    </span>
                                </span>
                            </div>

                            <h2 className="mt-4 text-2xl font-bold text-gray-900">
                                {selectedFood.name}
                            </h2>

                            <p className="mt-3 leading-7 text-gray-500">
                                {selectedFood.description}
                            </p>

                            <div className="mt-5 flex items-center gap-3">
                                <span className="text-2xl font-bold text-[#16A34A]">
                                    ৳{selectedFood.discountPrice || selectedFood.price}
                                </span>

                                {selectedFood.discountPrice && (
                                    <span className="text-gray-400 line-through">
                                        ৳{selectedFood.price}
                                    </span>
                                )}
                            </div>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <span className="rounded-full bg-gray-100 px-4 py-2 text-sm">
                                    {selectedFood.foodType}
                                </span>

                                <span className="flex items-center gap-1 rounded-full bg-orange-50 px-4 py-2 text-sm text-orange-600">
                                    <Flame size={15} />
                                    {selectedFood.spicyLevel}
                                </span>
                            </div>

                            {/* Ingredients */}
                            <div className="mt-7">
                                <h3 className="font-bold text-gray-900">Ingredients</h3>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {selectedFood.ingredients?.map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Allergens */}
                            <div className="mt-6">
                                <h3 className="font-bold text-gray-900">Allergens</h3>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {selectedFood.allergens?.map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Sizes */}
                            <div className="mt-6">
                                <h3 className="font-bold text-gray-900">Available Sizes</h3>

                                <div className="mt-3 space-y-2">
                                    {selectedFood.sizes?.map((size) => (
                                        <div
                                            key={size.name}
                                            className="flex justify-between rounded-xl border border-gray-100 p-3"
                                        >
                                            <span className="font-medium text-gray-700">
                                                {size.name}
                                            </span>

                                            <span className="font-bold text-[#16A34A]">
                                                + ৳{size.price}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Customizations */}
                            <div className="mt-6">
                                <h3 className="font-bold text-gray-900">
                                    Extra Customizations
                                </h3>

                                <div className="mt-3 space-y-2">
                                    {selectedFood.customizations?.map((item) => (
                                        <div
                                            key={item.name}
                                            className="flex justify-between rounded-xl border border-gray-100 p-3"
                                        >
                                            <span className="font-medium text-gray-700">
                                                {item.name}
                                            </span>

                                            <span className="font-bold text-[#16A34A]">
                                                + ৳{item.price}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {selectedFood.tags?.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-orange-50 px-3 py-2 text-xs font-semibold text-[#FF6B00]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Add to Cart */}
                            <button
                                onClick={() => handleAddToCart(selectedFood)}
                                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-4 font-bold text-white transition ${
                                    isInCart(selectedFood._id)
                                        ? "bg-[#16A34A] hover:bg-green-700"
                                        : "bg-[#FF6B00] hover:bg-orange-700"
                                }`}
                            >
                                {isInCart(selectedFood._id) ? (
                                    <>
                                        <Check size={20} />
                                        Added to Cart
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart size={20} />
                                        Add to Cart
                                    </>
                                )}
                            </button>

                            <Link
                                href={`/restaurants/${selectedFood.restaurantId}`}
                                onClick={() => setSelectedFood(null)}
                                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] py-4 font-bold text-white transition hover:bg-green-700"
                            >
                                <Utensils size={19} />
                                Visit Restaurant
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

function FoodCard({ food, onDetails, onAddToCart, inCart }) {
    return (
        <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

            <div className="relative h-52 overflow-hidden">
                <img
                    src={food.image}
                    alt={food.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                {food.discountPrice && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold text-white">
                        {Math.round(
                            ((food.price - food.discountPrice) / food.price) * 100
                        )}% OFF
                    </span>
                )}

                <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700">
                    {food.foodType}
                </span>
            </div>

            <div className="p-5">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#16A34A]">
                        {food.category}
                    </span>

                    <span className="flex items-center gap-1 text-sm font-bold text-orange-500">
                        <Star size={15} fill="currentColor" />
                        {food.rating}
                    </span>
                </div>

                <h3 className="mt-3 line-clamp-1 text-lg font-bold text-gray-900">
                    {food.name}
                </h3>

                <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                    {food.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-[#16A34A]">
                            ৳{food.discountPrice || food.price}
                        </span>

                        {food.discountPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ৳{food.price}
                            </span>
                        )}
                    </div>

                    <span className="text-xs text-gray-400">
                        {food.reviews} Reviews
                    </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                    <button
                        onClick={onDetails}
                        className="flex items-center justify-center gap-1 rounded-xl bg-[#16A34A] py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                        Details
                        <Plus size={17} />
                    </button>

                    <button
                        onClick={onAddToCart}
                        className={`flex items-center justify-center gap-1 rounded-xl py-3 text-sm font-semibold text-white transition ${
                            inCart
                                ? "bg-[#16A34A] hover:bg-green-700"
                                : "bg-[#FF6B00] hover:bg-orange-700"
                        }`}
                    >
                        {inCart ? (
                            <>
                                <Check size={17} />
                                Added to Cart
                            </>
                        ) : (
                            <>
                                <ShoppingCart size={17} />
                                Add Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
