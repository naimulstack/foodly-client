"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import useCollection from "../../components/useCollection";
import { formatCurrency } from "../../components/format";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { buttonVariants } from "../../../../components/ui/button";

export default function CustomerWishlistPage() {
    const { items: foods } = useCollection("/foods");

    const picks = foods.slice(0, 4);

    return (
        <div>
            <PageHeader
                eyebrow="Saved"
                title="Wishlist"
                description="Your favourite dishes, saved for later."
            />

            <Card className="border border-dashed border-gray-200 bg-white ring-0">
                <CardHeader className="sr-only">
                    <CardTitle>Wishlist</CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col items-center py-12 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                        <Heart size={26} />
                    </span>

                    <h3 className="mt-4 font-semibold text-gray-800">
                        Your wishlist is empty
                    </h3>

                    <p className="mt-1 max-w-sm text-sm text-gray-500">
                        Save dishes you love and they will wait for you right
                        here.
                    </p>

                    <Link
                        href="/foods"
                        className={buttonVariants({
                            className:
                                "mt-5 bg-[#16A34A] text-white hover:bg-green-700",
                        })}
                    >
                        Find something tasty
                    </Link>
                </CardContent>
            </Card>

            <div className="mt-6">
                <h3 className="text-lg font-bold text-gray-800">
                    Popular picks
                </h3>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {picks.map((food) => (
                        <Card
                            key={food._id}
                            className="overflow-hidden border border-gray-100 bg-white py-0 ring-0"
                        >
                            <img
                                src={food.image}
                                alt={food.name}
                                className="h-36 w-full object-cover"
                            />

                            <CardContent className="p-4">
                                <p className="truncate font-semibold text-gray-800">
                                    {food.name}
                                </p>

                                <p className="text-xs text-gray-400">
                                    {food.category}
                                </p>

                                <div className="mt-3 flex items-center justify-between">
                                    <span className="font-bold text-[#16A34A]">
                                        {formatCurrency(
                                            food.discountPrice ?? food.price
                                        )}
                                    </span>

                                    <Badge className="bg-amber-50 text-amber-600">
                                        <Star
                                            size={12}
                                            className="fill-amber-400 text-amber-400"
                                        />
                                        {food.rating}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
