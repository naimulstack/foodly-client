"use client";

import { useState } from "react";
import { Search } from "lucide-react";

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
import { Input } from "../../../../components/ui/input";
import { Skeleton } from "../../../../components/ui/skeleton";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../../../../components/ui/table";

export default function RestaurantMenuPage() {
    const { items: foods, loading } = useCollection("/foods");
    const [query, setQuery] = useState("");

    const search = query.toLowerCase();

    const filtered = foods.filter((food) =>
        `${food.name} ${food.category}`.toLowerCase().includes(search)
    );

    return (
        <div>
            <PageHeader
                eyebrow="Menu"
                title="Menu"
                description="Every dish listed for your restaurant."
            />

            <Card className="border border-gray-100 bg-white ring-0">
                <CardHeader>
                    <CardTitle>Menu items</CardTitle>

                    <div className="relative mt-2 max-w-sm">
                        <Search
                            size={16}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search dishes..."
                            className="border-gray-200 pl-9"
                        />
                    </div>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <Skeleton className="h-64 w-full bg-gray-100" />
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Dish</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {filtered.map((food) => (
                                    <TableRow key={food._id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={food.image}
                                                    alt={food.name}
                                                    className="h-10 w-10 rounded-lg object-cover"
                                                />

                                                <span className="font-medium text-gray-800">
                                                    {food.name}
                                                </span>
                                            </div>
                                        </TableCell>

                                        <TableCell className="text-gray-500">
                                            {food.category}
                                        </TableCell>

                                        <TableCell className="font-semibold text-gray-800">
                                            {formatCurrency(
                                                food.discountPrice ??
                                                    food.price
                                            )}
                                        </TableCell>

                                        <TableCell className="text-gray-500">
                                            {food.stock}
                                        </TableCell>

                                        <TableCell>
                                            <Badge
                                                className={
                                                    food.isAvailable === false
                                                        ? "bg-gray-100 text-gray-500"
                                                        : "bg-green-100 text-green-700"
                                                }
                                            >
                                                {food.isAvailable === false
                                                    ? "Unavailable"
                                                    : "Available"}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
