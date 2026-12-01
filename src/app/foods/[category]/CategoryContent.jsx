
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Star, ShoppingCart, ArrowLeft, Check } from "lucide-react";
import { useCart } from "../../context/CartContext";
import Navbar from "../../components/navbar";

export default function CategoryContent() {
    const { category } = useParams();

    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    const { addToCart, totalItems, isInCart } = useCart();

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/foods`)
            .then((res) => res.json())
            .then((data) => {
                setFoods(data);
                setLoading(false);
            });
    }, []);

    const categoryName = decodeURIComponent(category)
        .replace(/-/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());

    const categoryFoods = foods.filter(
        (food) =>
            food.category?.toLowerCase() === categoryName.toLowerCase()
    );

    const handleAddToCart = (food) => {
        addToCart(food);
    };

    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />

            {/* Hero */}
            <section className="bg-gradient-to-r from-[#16A34A] to-[#15803D] px-4 py-16 text-white">
                <div className="mx-auto max-w-7xl">

                    <Link
                        href="/foods"
                        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        All Foods
                    </Link>

                    <div className="flex flex-wrap items-center justify-between gap-5">
                        <div>
                            <p className="font-semibold text-orange-200">
                                Explore Our Menu
                            </p>

                            <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">
                                {categoryName}
                            </h1>

                            <p className="mt-4 max-w-xl text-white/85">
                                Discover delicious {categoryName.toLowerCase()} and
                                enjoy your favorite food with Foodly.
                            </p>
                        </div>

                        <Link
                            href="/cart"
                            className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-[#16A34A]"
                        >
                            <ShoppingCart size={20} />
                            My Cart ({totalItems})
                        </Link>
                    </div>
                </div>
            </section>

            {/* Foods */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                <div className="mb-8">
                    <p className="font-semibold text-[#FF6B00]">
                        Fresh & Delicious
                    </p>

                    <h2 className="mt-1 text-3xl font-bold text-gray-900">
                        {categoryName} Foods
                    </h2>

                    <p className="mt-2 text-gray-500">
                        {categoryFoods.length} foods available
                    </p>
                </div>

                {loading ? (
                    <div className="py-20 text-center font-semibold text-gray-500">
                        Loading delicious foods...
                    </div>
                ) : categoryFoods.length === 0 ? (
                    <div className="rounded-2xl bg-white py-20 text-center">
                        <h3 className="text-2xl font-bold text-gray-800">
                            No Foods Found
                        </h3>

                        <p className="mt-3 text-gray-500">
                            No foods available in this category right now.
                        </p>

                        <Link
                            href="/foods"
                            className="mt-6 inline-block rounded-xl bg-[#16A34A] px-6 py-3 font-semibold text-white"
                        >
                            Explore All Foods
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {categoryFoods.map((food) => (
                            <div
                                key={food._id}
                                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <img
                                        src={food.image}
                                        alt={food.name}
                                        className="h-full w-full object-cover transition duration-500 hover:scale-110"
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

                                    <h3 className="mt-3 text-lg font-bold text-gray-900">
                                        {food.name}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                        {food.description}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2">
                                        <span className="text-lg font-bold text-[#16A34A]">
                                            ৳{food.discountPrice || food.price}
                                        </span>

                                        {food.discountPrice && (
                                            <span className="text-sm text-gray-400 line-through">
                                                ৳{food.price}
                                            </span>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => handleAddToCart(food)}
                                        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white transition ${
                                            isInCart(food._id)
                                                ? "bg-[#16A34A] hover:bg-green-700"
                                                : "bg-[#FF6B00] hover:bg-orange-700"
                                        }`}
                                    >
                                        {isInCart(food._id) ? (
                                            <>
                                                <Check size={18} />
                                                Added to Cart
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={18} />
                                                Add to Cart
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </section>
        </main>
    );
}
