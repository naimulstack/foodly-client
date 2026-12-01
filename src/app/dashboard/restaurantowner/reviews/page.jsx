"use client";

import { Star } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import useCollection from "../../components/useCollection";
import { formatDate, initials } from "../../components/format";
import {
    Card,
    CardContent,
} from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "../../../../components/ui/avatar";
import { Skeleton } from "../../../../components/ui/skeleton";

export default function RestaurantReviewsPage() {
    const { items: reviews, loading } = useCollection("/reviews");

    return (
        <div>
            <PageHeader
                eyebrow="Feedback"
                title="Reviews"
                description={`${reviews.length} reviews from Foodly customers.`}
            />

            {loading ? (
                <Skeleton className="h-64 w-full bg-gray-100" />
            ) : (
                <div className="grid gap-4 lg:grid-cols-2">
                    {reviews.map((review) => (
                        <Card
                            key={review._id}
                            className="border border-gray-100 bg-white ring-0"
                        >
                            <CardContent>
                                <div className="flex items-start gap-3">
                                    <Avatar>
                                        <AvatarImage
                                            src={review.image}
                                            alt={review.name}
                                        />
                                        <AvatarFallback>
                                            {initials(review.name)}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="min-w-0">
                                                <p className="truncate font-semibold text-gray-800">
                                                    {review.name}
                                                </p>
                                                <p className="truncate text-xs text-gray-400">
                                                    {review.foodName} &middot;{" "}
                                                    {formatDate(
                                                        review.createdAt
                                                    )}
                                                </p>
                                            </div>

                                            <Badge className="bg-amber-50 text-amber-600">
                                                <Star
                                                    size={12}
                                                    className="fill-amber-400 text-amber-400"
                                                />
                                                {review.rating}
                                            </Badge>
                                        </div>

                                        <p className="mt-3 text-sm text-gray-600">
                                            {review.comment}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
