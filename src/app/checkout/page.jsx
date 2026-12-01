
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    MapPin,
    Phone,
    Mail,
    User,
    ShieldCheck,
    CreditCard,
    LoaderCircle,
    ShoppingBag,
    Truck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useSession } from "@/lib/auth-client";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const DELIVERY_FEE = 60;

export default function CheckoutPage() {
    const { cart, totalPrice } = useCart();
    const { data: session } = useSession();

    const user = session?.user;

    const [address, setAddress] = useState({
        name: "",
        email: "",
        phone: "",
        division: "",
        district: "",
        area: "",
        street: "",
        postalCode: "",
    });

    const [loadingProfile, setLoadingProfile] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [cancelled, setCancelled] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setCancelled(params.get("payment") === "cancelled");
    }, []);

    useEffect(() => {
        if (!user?.id) return;

        const loadProfile = async () => {
            const response = await fetch(
                `${API_URL}/user-profile/${encodeURIComponent(user.id)}`
            );

            if (!response.ok) {
                setError("Unable to load your saved address.");
                setLoadingProfile(false);
                return;
            }

            const profile = await response.json();

            setAddress({
                name: profile?.name || user.name || "",
                email: user.email || "",
                phone: profile?.phone || "",
                division: profile?.division || "",
                district: profile?.district || "",
                area: profile?.area || "",
                street: profile?.street || "",
                postalCode: profile?.postalCode || "",
            });

            setLoadingProfile(false);
        };

        loadProfile().catch(() => {
            setError("Unable to load your saved address.");
            setLoadingProfile(false);
        });
    }, [user]);

    const handleChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value,
        });
    };

    const grandTotal =
        Number(totalPrice) + (cart.length ? DELIVERY_FEE : 0);

    const handleCheckout = async () => {
        if (!cart.length) return;

        if (
            !address.name ||
            !address.phone ||
            !address.division ||
            !address.district ||
            !address.area ||
            !address.street
        ) {
            setError("Please complete your delivery address.");
            return;
        }

        setLoading(true);
        setError("");

        const response = await fetch("/api/checkout_sessions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                cart,
                deliveryInfo: address,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.error || "Unable to start checkout.");
            setLoading(false);
            return;
        }

        window.location.href = data.url;
    };

    const inputClass =
        "w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition";

    if (loadingProfile) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoaderCircle
                    className="animate-spin text-green-600"
                    size={32}
                />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-[65vh] flex flex-col items-center justify-center px-4">
                <User size={48} className="text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                    Please Login First
                </h2>
                <p className="text-gray-500 mt-2">
                    Login to continue with your checkout.
                </p>
                <Link
                    href="/login"
                    className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold"
                >
                    Login Now
                </Link>
            </div>
        );
    }

    if (!cart.length) {
        return (
            <div className="min-h-[65vh] flex flex-col items-center justify-center px-4">
                <ShoppingBag size={55} className="text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                    Your Cart is Empty
                </h2>
                <p className="text-gray-500 mt-2">
                    Add some delicious food before checkout.
                </p>
                <Link
                    href="/foods"
                    className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold"
                >
                    Explore Foods
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-10">
            <div className="max-w-7xl mx-auto px-4">

                <Link
                    href="/cart"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-green-600 mb-7"
                >
                    <ArrowLeft size={18} />
                    Back to Cart
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Checkout
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Confirm your delivery details and place your order.
                    </p>
                </div>

                {cancelled && (
                    <div className="bg-orange-50 border border-orange-200 text-orange-700 rounded-xl p-4 mb-6">
                        Your payment was cancelled. You can try again.
                    </div>
                )}

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Left Section */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Delivery Address */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-green-50 text-green-600 p-3 rounded-xl">
                                    <MapPin size={22} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Delivery Address
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Your saved profile address
                                    </p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-5">

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <User
                                            size={18}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />
                                        <input
                                            name="name"
                                            value={address.name}
                                            onChange={handleChange}
                                            className={`${inputClass} pl-10`}
                                            placeholder="Your full name"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />
                                        <input
                                            name="phone"
                                            value={address.phone}
                                            onChange={handleChange}
                                            className={`${inputClass} pl-10`}
                                            placeholder="01XXXXXXXXX"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />
                                        <input
                                            value={address.email}
                                            readOnly
                                            className={`${inputClass} pl-10 bg-gray-50 text-gray-500`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Division
                                    </label>
                                    <input
                                        name="division"
                                        value={address.division}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Division"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        District
                                    </label>
                                    <input
                                        name="district"
                                        value={address.district}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="District"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Area
                                    </label>
                                    <input
                                        name="area"
                                        value={address.area}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Area / Thana"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Postal Code
                                    </label>
                                    <input
                                        name="postalCode"
                                        value={address.postalCode}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Postal code"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                        Full Delivery Address
                                    </label>
                                    <textarea
                                        name="street"
                                        value={address.street}
                                        onChange={handleChange}
                                        rows={3}
                                        className={inputClass}
                                        placeholder="House number, road, building, landmark..."
                                    />
                                </div>

                            </div>

                            <p className="text-xs text-gray-400 mt-4">
                                You can edit this address for the current order.
                                Your saved profile will remain unchanged.
                            </p>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-5">
                                <div className="bg-orange-50 text-orange-500 p-3 rounded-xl">
                                    <CreditCard size={22} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Payment Method
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Select your payment method
                                    </p>
                                </div>
                            </div>

                            <div className="border-2 border-green-500 bg-green-50/50 rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="bg-white p-3 rounded-lg">
                                        <CreditCard
                                            className="text-green-600"
                                            size={23}
                                        />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-gray-800">
                                            Online Payment
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            Secure payment powered by Stripe
                                        </p>
                                    </div>
                                </div>

                                <div className="w-5 h-5 rounded-full border-[6px] border-green-600" />
                            </div>

                            <div className="flex items-center gap-2 text-xs text-gray-400 mt-4">
                                <ShieldCheck size={16} className="text-green-600" />
                                Your payment is securely processed.
                            </div>
                        </div>

                    </div>

                    {/* Right Section */}
                    <div>
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm sticky top-24">

                            <h2 className="text-xl font-bold text-gray-900 mb-5">
                                Order Summary
                            </h2>

                            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">

                                {cart.map((item, index) => {
                                    const price = Number(
                                        item.discountPrice || item.price
                                    );

                                    return (
                                        <div
                                            key={item._id || item.id || index}
                                            className="flex gap-3"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 rounded-xl object-cover bg-gray-100"
                                            />

                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                                                    {item.name}
                                                </h3>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    Quantity: {item.quantity}
                                                </p>

                                                <p className="text-sm font-bold text-green-600 mt-1">
                                                    ৳{(price * Number(item.quantity)).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}

                            </div>

                            <div className="border-t border-gray-100 my-5" />

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-gray-500">
                                    <span>Subtotal</span>
                                    <span>
                                        ৳{Number(totalPrice).toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between text-gray-500">
                                    <span className="flex items-center gap-2">
                                        <Truck size={16} />
                                        Delivery Fee
                                    </span>
                                    <span>৳{DELIVERY_FEE}</span>
                                </div>
                            </div>

                            <div className="border-t border-dashed border-gray-200 my-5" />

                            <div className="flex justify-between items-center mb-6">
                                <span className="font-bold text-gray-900">
                                    Total Amount
                                </span>

                                <span className="text-2xl font-extrabold text-green-600">
                                    ৳{grandTotal.toLocaleString()}
                                </span>
                            </div>

                            {error && (
                                <p className="text-sm text-red-500 mb-4">
                                    {error}
                                </p>
                            )}

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle
                                            className="animate-spin"
                                            size={20}
                                        />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        Place Order & Pay
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>

                            <p className="text-center text-xs text-gray-400 mt-4">
                                By placing your order, you agree to Foodly's terms.
                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
