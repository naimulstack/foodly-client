"use client";

import { useEffect, useState } from "react";
import { MessageSquareText, RefreshCw, Star } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";
import SearchInput from "../../components/SearchInput";
import { formatDate, initials } from "../../components/format";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function Stars({ value = 0 }) {
    return (
        <span className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={14}
                    className={
                        star <= Math.round(value)
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-200"
                    }
                />
            ))}
        </span>
    );
}

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState([]);
    const [status, setStatus] = useState("loading");
    const [reloadKey, setReloadKey] = useState(0);
    const [query, setQuery] = useState("");

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                const response = await fetch(`${API_URL}/reviews`, {
                    cache: "no-store",
                });

                if (!response.ok) throw new Error("Failed to load reviews");

                const data = await response.json();

                if (!active) return;

                setReviews(Array.isArray(data) ? data : []);
                setStatus("ready");
            } catch (error) {
                console.error("Reviews error:", error);

                if (active) setStatus("error");
            }
        })();

        return () => {
            active = false;
        };
    }, [reloadKey]);

    const averageRating = reviews.length
        ? (
              reviews.reduce(
                  (total, review) => total + (Number(review.rating) || 0),
                  0
              ) / reviews.length
          ).toFixed(1)
        : "0.0";

    const search = query.trim().toLowerCase();

    const filtered = [...reviews]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .filter((review) =>
            [review.name, review.foodName, review.comment]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(search)
        );

    return (
        <div>
            <PageHeader
                eyebrow="Customers"
                title="Reviews"
                description="Feedback customers left about food and restaurants."
                action={
                    <button
                        type="button"
                        onClick={() => {
                            setStatus("loading");
                            setReloadKey((key) => key + 1);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        <RefreshCw
                            size={15}
                            className={
                                status === "loading" ? "animate-spin" : ""
                            }
                        />
                        Refresh
                    </button>
                }
            />

            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Total reviews
                        </p>
                        <p className="mt-1 text-3xl font-extrabold text-gray-900">
                            {status === "ready" ? reviews.length : "\u2014"}
                        </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                        <MessageSquareText size={22} />
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Average rating
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-3xl font-extrabold text-gray-900">
                            {status === "ready" ? averageRating : "\u2014"}
                            <Star
                                size={22}
                                className="fill-amber-400 text-amber-400"
                            />
                        </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Star size={22} />
                    </div>
                </div>
            </div>

            <div className="mb-4">
                <SearchInput
                    value={query}
                    onChange={setQuery}
                    placeholder="Search reviews..."
                />
            </div>

            {status === "error" && (
                <div className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    Could not load reviews from the API. Please try again.
                </div>
            )}

            {status === "loading" && (
                <div className="grid gap-4 lg:grid-cols-2">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <div className="flex gap-3">
                                <div className="h-10 w-10 animate-pulse rounded-full bg-gray-100" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-3 w-32 animate-pulse rounded bg-gray-100" />
                                    <div className="h-3 w-24 animate-pulse rounded bg-gray-100" />
                                </div>
                            </div>
                            <div className="mt-4 h-3 w-full animate-pulse rounded bg-gray-100" />
                            <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-gray-100" />
                        </div>
                    ))}
                </div>
            )}

            {status === "ready" && filtered.length === 0 && (
                <EmptyState
                    icon={MessageSquareText}
                    title={search ? "No matching reviews" : "No reviews yet"}
                    description={
                        search
                            ? "Try another customer name, food or keyword."
                            : "Customer reviews will appear here once they start coming in."
                    }
                />
            )}

            {status === "ready" && filtered.length > 0 && (
                <div className="grid gap-4 lg:grid-cols-2">
                    {filtered.map((review) => (
                        <article
                            key={
                                review._id ??
                                `${review.name}-${review.createdAt}`
                            }
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-50 text-sm font-bold text-green-700">
                                    {review.image ? (
                                        <img
                                            src={review.image}
                                            alt={review.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        initials(review.name)
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate font-semibold text-gray-800">
                                                {review.name}
                                            </p>

                                            <p className="truncate text-xs text-gray-400">
                                                {review.foodName} &middot;{" "}
                                                {formatDate(review.createdAt)}
                                            </p>
                                        </div>

                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600">
                                            <Star
                                                size={12}
                                                className="fill-amber-400 text-amber-400"
                                            />
                                            {review.rating}
                                        </span>
                                    </div>

                                    <div className="mt-2">
                                        <Stars value={review.rating} />
                                    </div>

                                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                                        {review.comment}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
