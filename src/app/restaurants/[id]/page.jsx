
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import {
  ArrowLeft,
  Search,
  Star,
  Clock,
  MapPin,
  Phone,
  Plus,
  Minus,
  ShoppingBag,
  Heart,
  Bike,
  Utensils,
  MessageSquare,
} from "lucide-react";
import Navbar from "../../components/navbar";

export default function RestaurantDetails() {
  const { id } = useParams();

  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();

  useEffect(() => {
    Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/restaurants`).then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/foods`).then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews`).then((res) => res.json()),
    ]).then(([restaurantData, foodData, reviewData]) => {
      setRestaurant(
        restaurantData.find((item) => item._id === id)
      );

      setFoods(
        foodData.filter((food) => String(food.restaurantId) === String(id))
      );

      setReviews(
        reviewData.filter((review) => String(review.restaurantId) === String(id))
      );

      setLoading(false);
    });
  }, [id]);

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
    );

  const subtotal = cart.reduce(
    (total, item) =>
      total + (item.discountPrice || item.price) * item.quantity,
    0
  );

  const deliveryFee = restaurant?.deliveryFee || 0;
  const total = subtotal + deliveryFee;

  const popularFoods = filteredFoods.filter((food) => food.isPopular);

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-16">
      <Navbar />
      {loading ? (
        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-lg font-semibold text-gray-500">
            Loading restaurant...
          </p>
        </div>
      ) : !restaurant ? (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
          <Utensils size={50} className="text-[#FF6B00]" />
          <h2 className="text-2xl font-bold text-gray-800">
            Restaurant Not Found
          </h2>
          <Link
            href="/restaurants"
            className="rounded-xl bg-[#FF6B00] px-6 py-3 text-white"
          >
            Back to Restaurants
          </Link>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#FF6B00]">
              Home
            </Link>
            <span>/</span>
            <Link href="/restaurants" className="hover:text-[#FF6B00]">
              Restaurants
            </Link>
            <span>/</span>
            <span className="font-semibold text-gray-800">
              {restaurant.name}
            </span>
          </div>

          {/* Restaurant Cover */}
          <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
            <img
              src={restaurant.coverImage || restaurant.image}
              alt={restaurant.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute bottom-0 left-0 p-6 sm:p-10">
              <span className="mb-3 inline-block rounded-full bg-[#FF6B00] px-4 py-1 text-sm font-semibold text-white">
                {restaurant.category}
              </span>

              <h1 className="text-3xl font-bold text-white sm:text-5xl">
                {restaurant.name}
              </h1>

              <p className="mt-3 max-w-xl text-sm text-white/90 sm:text-base">
                {restaurant.description}
              </p>
            </div>

            <button className="absolute right-5 top-5 rounded-full bg-white p-3 text-gray-700 shadow-lg transition hover:text-red-500">
              <Heart size={22} />
            </button>
          </div>

          {/* Restaurant Information */}
          <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:grid-cols-4">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-[#FF6B00]">
                <Star size={22} />
              </div>
              <div>
                <p className="font-bold text-gray-800">
                  {restaurant.rating || "New"}
                </p>
                <p className="text-xs text-gray-500">
                  {restaurant.totalReviews || 0} Reviews
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <Clock size={22} />
              </div>
              <div>
                <p className="font-bold text-gray-800">
                  {restaurant.deliveryTime}
                </p>
                <p className="text-xs text-gray-500">Delivery Time</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-[#FF6B00]">
                <Bike size={22} />
              </div>
              <div>
                <p className="font-bold text-gray-800">
                  ৳{restaurant.deliveryFee}
                </p>
                <p className="text-xs text-gray-500">Delivery Fee</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <MapPin size={22} />
              </div>
              <div>
                <p className="font-bold text-gray-800">
                  Location
                </p>
                <p className="line-clamp-1 text-xs text-gray-500">
                  {restaurant.address}
                </p>
              </div>
            </div>
          </div>

          {/* Open Status */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-5">
            <div>
              <p className="font-bold text-gray-800">
                Restaurant Status
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {restaurant.openingHours || "Check restaurant availability"}
              </p>
            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${restaurant.isOpen
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
                }`}
            >
              {restaurant.isOpen ? "Open Now" : "Closed"}
            </span>
          </div>

          {/* Menu Section */}
          <div className="mt-12">
            <div className="mb-6">
              <p className="font-semibold text-[#FF6B00]">
                Explore Our Menu
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Delicious Food Menu
              </h2>
              <p className="mt-2 text-gray-500">
                Choose your favorite food and add it to your cart.
              </p>
            </div>

            {/* Search */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your favorite food..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-[#FF6B00]"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${selectedCategory === category
                      ? "bg-[#FF6B00] text-white"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-[#FF6B00] hover:text-[#FF6B00]"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Popular Foods */}
            {popularFoods.length > 0 && selectedCategory === "All" && !search && (
              <div className="mb-12">
                <h3 className="mb-5 text-2xl font-bold text-gray-900">
                  Popular Items
                </h3>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {popularFoods.map((food) => (
                    <div
                      key={food._id}
                      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                    >
                      <div className="relative h-48">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold text-white">
                          Best Seller
                        </span>
                      </div>

                      <div className="p-5">
                        <h4 className="text-lg font-bold text-gray-800">
                          {food.name}
                        </h4>

                        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                          {food.description}
                        </p>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#FF6B00]">
                              ৳{food.discountPrice || food.price}
                            </span>
                            {food.discountPrice && (
                              <span className="text-sm text-gray-400 line-through">
                                ৳{food.price}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => addToCart(food)}
                            disabled={!food.isAvailable || !restaurant.isOpen}
                            className="rounded-xl bg-[#FF6B00] p-3 text-white transition hover:bg-[#e85f00] disabled:cursor-not-allowed disabled:bg-gray-300"
                          >
                            <Plus size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All Foods */}
            <h3 className="mb-5 text-2xl font-bold text-gray-900">
              {selectedCategory === "All" ? "All Foods" : selectedCategory}
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFoods.map((food) => (
                <div
                  key={food._id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-48">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="h-full w-full object-cover"
                    />

                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${food.isAvailable
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                        }`}
                    >
                      {food.isAvailable ? "Available" : "Sold Out"}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#FF6B00]">
                      {food.category}
                    </p>

                    <h4 className="mt-2 text-lg font-bold text-gray-800">
                      {food.name}
                    </h4>

                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                      {food.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-[#FF6B00]">
                          ৳{food.discountPrice || food.price}
                        </span>

                        {food.discountPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            ৳{food.price}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(food)}
                        disabled={!food.isAvailable || !restaurant.isOpen}
                        className="flex items-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e85f00] disabled:cursor-not-allowed disabled:bg-gray-300"
                      >
                        <Plus size={17} />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredFoods.length === 0 && (
              <div className="rounded-2xl bg-white py-16 text-center">
                <ShoppingBag size={45} className="mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-bold text-gray-800">
                  No Foods Found
                </h3>
                <p className="mt-2 text-gray-500">
                  Try searching with another food name.
                </p>
              </div>
            )}
          </div>

          {/* Reviews */}
          <section className="mt-16">
            <div className="mb-6">
              <p className="font-semibold text-[#FF6B00]">
                Customer Feedback
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Customer Reviews
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-800">
                        {review.name || review.userName}
                      </h4>
                      <p className="mt-1 text-xs text-gray-400">
                        {review.createdAt
                          ? new Date(review.createdAt).toLocaleDateString()
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-sm font-bold text-orange-500">
                      <Star size={16} fill="currentColor" />
                      {review.rating}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>

            {reviews.length === 0 && (
              <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
                No reviews yet. Be the first to review this restaurant!
              </p>
            )}
          </section>

          {/* Restaurant Information */}
          <section className="mt-16 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-2xl font-bold text-gray-900">
              About {restaurant.name}
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              {restaurant.description}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 text-[#FF6B00]" />
                <div>
                  <h4 className="font-bold text-gray-800">Address</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    {restaurant.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 text-[#FF6B00]" />
                <div>
                  <h4 className="font-bold text-gray-800">Contact</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    {restaurant.phone || "Contact information unavailable"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 text-[#FF6B00]" />
                <div>
                  <h4 className="font-bold text-gray-800">Opening Hours</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    {restaurant.openingHours || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShoppingBag className="mt-1 text-[#FF6B00]" />
                <div>
                  <h4 className="font-bold text-gray-800">Minimum Order</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    ৳{restaurant.minimumOrder || 0}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Cart */}
          <aside className="mt-12 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-[#FF6B00]">
                <ShoppingBag size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Your Cart
                </h2>
                <p className="text-sm text-gray-500">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
                </p>
              </div>
            </div>

            {cart.map((item) => (
              <div
                key={item._id}
                className="mt-5 flex items-center justify-between gap-3 border-b border-gray-100 pb-4"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">
                    {item.name}
                  </h4>
                  <p className="mt-1 text-sm text-[#FF6B00]">
                    ৳{item.discountPrice || item.price}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQuantity(item._id)}
                    className="rounded-lg bg-gray-100 p-2"
                  >
                    <Minus size={15} />
                  </button>

                  <span className="font-bold">{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item._id)}
                    className="rounded-lg bg-gray-100 p-2"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            ))}

            {cart.length === 0 && (
              <p className="py-8 text-center text-gray-500">
                Your cart is empty. Add some delicious food!
              </p>
            )}

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>৳{subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>৳{deliveryFee}</span>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
                <span>Total</span>
                <span className="text-[#FF6B00]">৳{total}</span>
              </div>
            </div>

            <button
              disabled={cart.length === 0 || !restaurant.isOpen}
              className="mt-6 w-full rounded-xl bg-[#FF6B00] py-4 font-bold text-white transition hover:bg-[#e85f00] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Proceed to Checkout
            </button>
          </aside>

        </div>
      )}
    </main>
  );
}
