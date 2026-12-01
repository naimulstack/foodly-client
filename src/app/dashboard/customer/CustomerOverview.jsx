"use client";

import Link from "next/link";
import {
    ArrowRight,
    ShoppingBag,
    Star,
    Store,
    Utensils,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useSession } from "../../../lib/auth-client";
import PageHeader from "../components/PageHeader";
import StatGrid from "../components/StatGrid";
import useCollection from "../components/useCollection";
import { formatCurrency, initials } from "../components/format";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { buttonVariants } from "../../../components/ui/button";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "../../../components/ui/avatar";
import { Skeleton } from "../../../components/ui/skeleton";

export default function CustomerDashboardPage() {
    const { data: session } = useSession();
    const { totalItems, totalPrice } = useCart();

    const { items: restaurants, loading: loadingRestaurants } =
        useCollection("/restaurants");
    const { items: categories } = useCollection("/categories");
    const { items: foods } = useCollection("/foods");
    const { items: reviews } = useCollection("/reviews");

    const firstName = session?.user?.name?.split(" ")[0];

    const stats = [
        {
            label: "Cart items",
            value: totalItems,
            hint: formatCurrency(totalPrice),
            icon: ShoppingBag,
            tone: "green",
        },
        {
            label: "Restaurants",
            value: restaurants.length,
            hint: "Ready to order",
            icon: Store,
            tone: "orange",
        },
        {
            label: "Categories",
            value: categories.length,
            hint: "Explore the menu",
            icon: Utensils,
            tone: "blue",
        },
        {
            label: "Reviews",
            value: reviews.length,
            hint: "From the community",
            icon: Star,
            tone: "purple",
        },
    ];

    const popular = [...restaurants]
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 3);

    const latestFoods = foods.slice(0, 4);

    const latestReviews = [...reviews]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

    return (
        <div>
            <PageHeader
                eyebrow="Customer"
                title={`Hey${firstName ? `, ${firstName}` : ""}!`}
                description="What are we eating today?"
                action={
                    <Link
                        href="/foods"
                        className={buttonVariants({
                            className:
                                "h-9 bg-[#16A34A] px-4 text-white hover:bg-green-700",
                        })}
                    >
                        Browse foods
                        <ArrowRight size={16} />
                    </Link>
                }
            />

            <StatGrid stats={stats} loading={loadingRestaurants} />

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="border border-gray-100 bg-white ring-0 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Popular restaurants</CardTitle>
                        <CardDescription>
                            Top rated places right now.
                        </CardDescription>

                        <CardAction>
                            <Link
                                href="/restaurants"
                                className="text-sm font-semibold text-[#16A34A] hover:text-green-700"
                            >
                                View all
                            </Link>
                        </CardAction>
                    </CardHeader>

                    <CardContent className="space-y-3">
                        {loadingRestaurants &&
                            [0, 1, 2].map((item) => (
                                <Skeleton
                                    key={item}
                                    className="h-20 w-full bg-gray-100"
                                />
                            ))}

                        {!loadingRestaurants &&
                            popular.map((restaurant) => (
                                <div
                                    key={restaurant._id}
                                    className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
                                >
                                    <img
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        className="h-14 w-14 rounded-xl object-cover"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-semibold text-gray-800">
                                            {restaurant.name}
                                        </p>

                                        <p className="truncate text-xs text-gray-400">
                                            {restaurant.category} &middot;{" "}
                                            {restaurant.deliveryTime}
                                        </p>
                                    </div>

                                    <Badge className="bg-amber-50 text-amber-600">
                                        <Star
                                            size={12}
                                            className="fill-amber-400 text-amber-400"
                                        />
                                        {restaurant.rating}
                                    </Badge>

                                    <Link
                                        href={`/restaurants/${restaurant._id}`}
                                        className={buttonVariants({
                                            variant: "outline",
                                            size: "sm",
                                            className: "border-gray-200",
                                        })}
                                    >
                                        View
                                    </Link>
                                </div>
                            ))}

                        {!loadingRestaurants && popular.length === 0 && (
                            <p className="py-8 text-center text-sm text-gray-500">
                                No restaurants available right now.
                            </p>
                        )}
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card className="border border-gray-100 bg-white ring-0">
                        <CardHeader>
                            <CardTitle>Your cart</CardTitle>

                            <CardDescription>
                                {totalItems}{" "}
                                {totalItems === 1 ? "item" : "items"} &middot;{" "}
                                {formatCurrency(totalPrice)}
                            </CardDescription>
                        </CardHeader>

                        <CardFooter className="border-t border-gray-100 bg-gray-50">
                            <Link
                                href="/cart"
                                className={buttonVariants({
                                    className:
                                        "w-full bg-[#16A34A] text-white hover:bg-green-700",
                                })}
                            >
                                Go to cart
                            </Link>
                        </CardFooter>
                    </Card>

                    <Card className="border border-gray-100 bg-white ring-0">
                        <CardHeader>
                            <CardTitle>Categories</CardTitle>
                            <CardDescription>
                                Find your next craving.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <Link
                                    key={category._id}
                                    href={`/foods/${category.slug}`}
                                    className="rounded-full bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-green-700"
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Card className="border border-gray-100 bg-white ring-0">
                    <CardHeader>
                        <CardTitle>Recommended foods</CardTitle>
                        <CardDescription>
                            Popular picks from the menu.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid grid-cols-2 gap-3">
                        {latestFoods.map((food) => (
                            <Link
                                key={food._id}
                                href={`/foods/${food.category?.toLowerCase()}`}
                                className="overflow-hidden rounded-xl border border-gray-100 transition hover:border-green-200"
                            >
                                <img
                                    src={food.image}
                                    alt={food.name}
                                    className="h-24 w-full object-cover"
                                />

                                <div className="p-3">
                                    <p className="truncate text-sm font-semibold text-gray-800">
                                        {food.name}
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-[#16A34A]">
                                        {formatCurrency(
                                            food.discountPrice ?? food.price
                                        )}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </CardContent>
                </Card>

                <Card className="border border-gray-100 bg-white ring-0">
                    <CardHeader>
                        <CardTitle>Latest reviews</CardTitle>
                        <CardDescription>
                            Fresh from the community.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        {latestReviews.map((review) => (
                            <div
                                key={review._id}
                                className="flex gap-3"
                            >
                                <Avatar>
                                    <AvatarImage
                                        src={review.image}
                                        alt={review.name}
                                    />
                                    <AvatarFallback>
                                        {initials(review.name)}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="truncate text-sm font-semibold text-gray-800">
                                            {review.name}
                                        </p>

                                        <Badge className="bg-amber-50 text-amber-600">
                                            <Star
                                                size={12}
                                                className="fill-amber-400 text-amber-400"
                                            />
                                            {review.rating}
                                        </Badge>
                                    </div>

                                    <p className="text-xs text-gray-400">
                                        {review.foodName}
                                    </p>

                                    <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                                        {review.comment}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
