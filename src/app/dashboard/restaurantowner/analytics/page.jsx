"use client";

import { ChartNoAxesCombined, Star, Utensils } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import StatGrid from "../../components/StatGrid";
import useCollection from "../../components/useCollection";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";
import { Progress } from "../../../../components/ui/progress";

export default function RestaurantAnalyticsPage() {
    const { items: foods, loading } = useCollection("/foods");
    const { items: reviews } = useCollection("/reviews");

    const names = [...new Set(foods.map((food) => food.category))];

    const categories = names
        .map((name) => ({
            name,
            count: foods.filter((food) => food.category === name).length,
        }))
        .sort((a, b) => b.count - a.count);

    const max = Math.max(...categories.map((item) => item.count), 1);

    const averageRating = reviews.length
        ? (
              reviews.reduce(
                  (total, review) => total + Number(review.rating),
                  0
              ) / reviews.length
          ).toFixed(1)
        : "\u2014";

    const stats = [
        {
            label: "Menu items",
            value: foods.length,
            hint: "Listed dishes",
            icon: Utensils,
            tone: "orange",
        },
        {
            label: "Reviews",
            value: reviews.length,
            hint: "Total feedback",
            icon: Star,
            tone: "purple",
        },
        {
            label: "Avg. rating",
            value: averageRating,
            hint: "Customer score",
            icon: Star,
            tone: "green",
        },
        {
            label: "Categories",
            value: names.length,
            hint: "Menu spread",
            icon: ChartNoAxesCombined,
            tone: "blue",
        },
    ];

    return (
        <div>
            <PageHeader
                eyebrow="Insights"
                title="Analytics"
                description="A quick look at your menu and customer feedback."
            />

            <StatGrid stats={stats} loading={loading} />

            <Card className="mt-6 border border-gray-100 bg-white ring-0">
                <CardHeader>
                    <CardTitle>Foods per category</CardTitle>
                    <CardDescription>
                        Where your menu is concentrated.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5">
                    {categories.map((item) => (
                        <div key={item.name}>
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-gray-700">
                                    {item.name}
                                </span>

                                <span className="text-gray-400">
                                    {item.count} items
                                </span>
                            </div>

                            <Progress
                                value={(item.count / max) * 100}
                                className="mt-2 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-gray-100 [&_[data-slot=progress-indicator]]:bg-[#16A34A]"
                            />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
