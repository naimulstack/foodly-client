
"use client";

import Link from "next/link";
import Image from "next/image";
import {
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    ArrowLeft,
    ShoppingBag,
    Truck,
    ShieldCheck,
    Tag,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import Navbar from "../components/navbar";

export default function CartPage() {
    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalItems,
        totalPrice,
    } = useCart();

    const deliveryFee = cart.length > 0 ? 60 : 0;
    const grandTotal = totalPrice + deliveryFee;

    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />

            {/* Hero */}
            <section className="bg-gradient-to-r from-[#16A34A] to-[#15803D] px-4 py-12 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="font-semibold text-orange-200">
                        Your Food Basket
                    </p>

                    <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">
                        My Cart
                    </h1>

                    <p className="mt-3 text-white/80">
                        Review your favorite foods before placing your order.
                    </p>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {cart.length === 0 ? (

                    /* Empty Cart */
                    <div className="rounded-3xl border border-gray-100 bg-white px-5 py-20 text-center shadow-sm">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
                            <ShoppingCart size={45} className="text-[#16A34A]" />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold text-gray-900">
                            Your Cart is Empty!
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-gray-500">
                            Looks like you haven't added any delicious food to your cart yet.
                            Explore our menu and find something you love.
                        </p>

                        <Link
                            href="/foods"
                            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-7 py-4 font-bold text-white transition hover:bg-green-700"
                        >
                            <ShoppingBag size={20} />
                            Explore Foods
                        </Link>

                    </div>

                ) : (

                    <div className="grid items-start gap-8 lg:grid-cols-3">

                        {/* Cart Items */}
                        <section className="space-y-5 lg:col-span-2">

                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        Cart Items
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {totalItems} items in your cart
                                    </p>
                                </div>

                                <Link
                                    href="/foods"
                                    className="flex items-center gap-2 text-sm font-semibold text-[#16A34A] hover:text-green-700"
                                >
                                    <ArrowLeft size={17} />
                                    Continue Shopping
                                </Link>
                            </div>

                            {cart.map((food) => (
                                <div
                                    key={food._id}
                                    className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                                >

                                    {/* Food Image */}
                                    <img
                                        src={food.image}
                                        alt={food.name}
                                        className="h-32 w-full rounded-xl object-cover sm:w-36"
                                    />

                                    {/* Food Information */}
                                    <div className="flex-1">

                                        <span className="text-xs font-semibold text-[#16A34A]">
                                            {food.category}
                                        </span>

                                        <h3 className="mt-1 text-lg font-bold text-gray-900">
                                            {food.name}
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-500">
                                            {food.foodType}
                                        </p>

                                        <p className="mt-3 text-lg font-bold text-[#16A34A]">
                                            ৳{food.discountPrice || food.price}
                                        </p>

                                    </div>

                                    {/* Quantity and Remove */}
                                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">

                                        <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-2">

                                            <button
                                                onClick={() => decreaseQuantity(food._id)}
                                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition hover:bg-gray-200"
                                            >
                                                <Minus size={16} />
                                            </button>

                                            <span className="min-w-5 text-center font-bold text-gray-900">
                                                {food.quantity}
                                            </span>

                                            <button
                                                onClick={() => increaseQuantity(food._id)}
                                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 text-[#16A34A] transition hover:bg-green-100"
                                            >
                                                <Plus size={16} />
                                            </button>

                                        </div>

                                        <div className="flex items-center gap-4">

                                            <span className="font-bold text-gray-900">
                                                ৳{(food.discountPrice || food.price) * food.quantity}
                                            </span>

                                            <button
                                                onClick={() => removeFromCart(food._id)}
                                                className="rounded-lg bg-red-50 p-2 text-red-500 transition hover:bg-red-100"
                                                title="Remove Food"
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    </div>
                                </div>
                            ))}

                        </section>

                        {/* Order Summary */}
                        <aside className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">

                            <h2 className="text-xl font-bold text-gray-900">
                                Order Summary
                            </h2>

                            <div className="mt-6 space-y-4">

                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({totalItems} items)</span>
                                    <span className="font-semibold text-gray-900">
                                        ৳{totalPrice}
                                    </span>
                                </div>

                                <div className="flex justify-between text-gray-600">
                                    <span className="flex items-center gap-2">
                                        <Truck size={17} />
                                        Delivery Fee
                                    </span>

                                    <span className="font-semibold text-gray-900">
                                        ৳{deliveryFee}
                                    </span>
                                </div>

                                <div className="flex justify-between text-gray-600">
                                    <span className="flex items-center gap-2">
                                        <Tag size={17} />
                                        Discount
                                    </span>

                                    <span className="font-semibold text-[#16A34A]">
                                        Included in food price
                                    </span>
                                </div>

                                <div className="border-t border-dashed border-gray-200 pt-5">
                                    <div className="flex justify-between">
                                        <span className="text-lg font-bold text-gray-900">
                                            Total
                                        </span>

                                        <span className="text-2xl font-extrabold text-[#16A34A]">
                                            ৳{grandTotal}
                                        </span>
                                    </div>
                                </div>

                            </div>

                            <Link
                                href="/checkout"
                                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B00] py-4 font-bold text-white transition hover:bg-orange-700"
                            >
                                Proceed to Checkout
                                <ArrowLeft size={19} className="rotate-180" />
                            </Link>

                            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                                <ShieldCheck size={17} className="text-[#16A34A]" />
                                Safe and Secure Checkout
                            </div>

                            <Link
                                href="/foods"
                                className="mt-5 block text-center text-sm font-semibold text-[#16A34A] hover:underline"
                            >
                                Continue Shopping
                            </Link>

                        </aside>

                    </div>
                )}

            </div>
        </main>
    );
}
