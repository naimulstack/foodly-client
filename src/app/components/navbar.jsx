
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  UserRound,
  ChevronDown,
  LogOut,
  Settings,
  Package,
} from "lucide-react";
import Image from "next/image";
import Logo from "../Images/foodly_logo.png";
import { useSession, signOut } from "../../lib/auth-client";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [foodOpen, setFoodOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const router = useRouter();

  const { data: session, isPending } = useSession();

  const user = session?.user;
  const profileImage = user?.image;

  const handleLogout = async () => {
    await signOut();
    setProfileOpen(false);
    setIsOpen(false);
    router.push("/login");
    router.refresh();
  };

  const ProfileAvatar = () => (
    <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-green-600 bg-green-50">
      {profileImage ? (
        <Image
          src={profileImage}
          alt="Profile"
          width={44}
          height={44}
          unoptimized
          className="h-full w-full object-cover"
        />
      ) : (
        <UserRound size={23} className="text-green-700" />
      )}
    </div>
  );

  const handleDashboard = () => {
    const role = user?.role?.toLowerCase();

    if (role === "customer") {
      router.push("/dashboard/customer");
    } else if (role === "admin") {
      router.push("/dashboard/admin");
    } else if (role === "vendor") {
      router.push("/dashboard/restaurantowner");
    }

    setProfileOpen(false);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/">
          <Image
            src={Logo}
            alt="Foodly Logo"
            width={100}
            height={75}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="font-semibold text-green-700">
            Home
          </Link>

          <Link href="/restaurants" className="text-gray-700 hover:text-green-700">
            Restaurants
          </Link>

          <div className="group relative">
            <Link
              href="/foods"
              onClick={() => setFoodOpen(!foodOpen)}
              className="flex items-center gap-1 text-gray-700 transition hover:text-green-700"
            >
              Foods
              <ChevronDown size={16} />
            </Link>

            <div className="invisible absolute left-0 top-full z-50 w-52 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
                {[
                  "Pizza",
                  "Burger",
                  "Biryani",
                  "Pasta",
                  "Sandwich",
                  "Chicken",
                  "Desserts",
                ].map((food) => (
                  <Link
                    key={food}
                    href={`/foods/${food.toLowerCase()}`}
                    className="block rounded-lg px-4 py-2.5 text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                  >
                    {food}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/offers" className="text-gray-700 hover:text-green-700">
            Offers
          </Link>

          <Link href="/about" className="text-gray-700 hover:text-green-700">
            About
          </Link>

          <Link href="/contact" className="text-gray-700 hover:text-green-700">
            Contact
          </Link>
        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-5 md:flex">
          <button className="text-gray-700 hover:text-green-700" aria-label="Search">
            <Search size={21} />
          </button>

          <Link href="/cart" className="relative text-gray-700 hover:text-green-700">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {!isPending && (
            user ? (
              <div className="group relative">
                <Link
                  href="/profile"
                  title="My Profile"
                  className="block rounded-full transition hover:ring-4 hover:ring-green-100"
                >
                  <ProfileAvatar />
                </Link>

                {/* Profile Dropdown */}
                <div className="invisible absolute right-0 top-full z-50 w-64 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">

                    <div className="border-b border-gray-100 bg-green-50/60 p-4">
                      <p className="font-bold text-gray-800">
                        {user.name}
                      </p>
                      <p className="mt-1 truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    <div className="p-2">

                      <button
                        onClick={handleDashboard}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-gray-700 hover:bg-green-50"
                      >
                        <Package size={18} />
                        Dashboard
                      </button>

                      <Link
                        href="/profile"
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                      >
                        <UserRound size={18} />
                        My Profile
                      </Link>


                      <div className="my-1 border-t border-gray-100" />

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                      >
                        <LogOut size={18} />
                        Log Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2.5 font-semibold text-white transition hover:bg-green-800"
              >
                <UserRound size={18} />
                Login / Sign Up
              </Link>
            )
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-800 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            <Link href="/" onClick={() => setIsOpen(false)} className="font-semibold text-green-700">
              Home
            </Link>

            <Link href="/restaurants" onClick={() => setIsOpen(false)} className="text-gray-700">
              Restaurants
            </Link>

            <div>
              <button
                onClick={() => setFoodOpen(!foodOpen)}
                className="flex w-full items-center justify-between text-gray-700"
              >
                Foods
                <ChevronDown
                  size={18}
                  className={`transition ${foodOpen ? "rotate-180" : ""}`}
                />
              </button>

              {foodOpen && (
                <div className="mt-3 flex flex-col gap-3 border-l-2 border-green-600 pl-4">
                  {[
                    "Pizza",
                    "Burger",
                    "Biryani",
                    "Pasta",
                    "Sandwich",
                    "Chicken",
                    "Desserts",
                  ].map((food) => (
                    <Link
                      key={food}
                      href={`/foods/${food.toLowerCase()}`}
                      onClick={() => {
                        setIsOpen(false);
                        setFoodOpen(false);
                      }}
                      className="text-sm text-gray-600 hover:text-green-700"
                    >
                      {food}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/offers" onClick={() => setIsOpen(false)} className="text-gray-700">
              Offers
            </Link>

            <Link href="/about" onClick={() => setIsOpen(false)} className="text-gray-700">
              About
            </Link>

            <Link href="/contact" onClick={() => setIsOpen(false)} className="text-gray-700">
              Contact
            </Link>

            <Link
              href="/cart"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-gray-700"
            >
              <ShoppingCart size={20} />
              Cart
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Profile */}
            {!isPending && (
              user ? (
                <div className="border-t border-gray-100 pt-4">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex w-full items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <ProfileAvatar />

                      <div className="text-left">
                        <p className="font-semibold text-gray-800">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          My Account
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      size={19}
                      className={`transition ${profileOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {profileOpen && (
                    <div className="mt-4 flex flex-col gap-1 pl-3">

                      <button
                        onClick={handleDashboard}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-gray-700 hover:bg-green-50"
                      >
                        <Package size={18} />
                        Dashboard
                      </button>

                      <Link
                        href="/profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-green-50"
                      >
                        <UserRound size={18} />
                        My Profile
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
                      >
                        <LogOut size={18} />
                        Log Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full bg-green-700 px-5 py-3 text-center font-semibold text-white"
                >
                  Login / Sign Up
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
