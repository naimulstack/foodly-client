"use client";

import Link from "next/link";
import { Home, MapPin, Pencil, Phone } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import useProfile from "../../components/useProfile";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { buttonVariants } from "../../../../components/ui/button";

export default function CustomerAddressesPage() {
    const { user, profile } = useProfile();

    const address = [
        profile?.street,
        profile?.area,
        profile?.district,
        profile?.division,
        profile?.postalCode,
    ].filter(Boolean);

    return (
        <div>
            <PageHeader
                eyebrow="Account"
                title="Addresses"
                description="Where should Foodly deliver your orders?"
            />

            <Card className="max-w-3xl border border-gray-100 bg-white ring-0">
                <CardHeader>
                    <CardTitle>Delivery address</CardTitle>
                    <CardDescription>
                        Your default address used at checkout.
                    </CardDescription>

                    <CardAction>
                        <Link
                            href="/dashboard/customer/profile"
                            className={buttonVariants({
                                variant: "outline",
                                size: "sm",
                                className: "border-gray-200",
                            })}
                        >
                            <Pencil size={14} />
                            Edit
                        </Link>
                    </CardAction>
                </CardHeader>

                <CardContent>
                    {address.length > 0 ? (
                        <div className="flex gap-4 rounded-xl border border-gray-100 p-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                <Home size={21} />
                            </span>

                            <div className="text-sm">
                                <div className="flex items-center gap-2">
                                    <p className="font-semibold text-gray-800">
                                        {user?.name}
                                    </p>
                                    <Badge className="bg-green-100 text-green-700">
                                        Default
                                    </Badge>
                                </div>

                                <p className="mt-1 text-gray-500">
                                    {address.join(", ")}
                                </p>

                                {profile?.phone && (
                                    <p className="mt-2 flex items-center gap-2 text-gray-500">
                                        <Phone size={14} />
                                        {profile.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center py-12 text-center">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
                                <MapPin size={26} />
                            </span>

                            <h3 className="mt-4 font-semibold text-gray-800">
                                No address saved
                            </h3>

                            <p className="mt-1 max-w-sm text-sm text-gray-500">
                                Add your delivery address from your profile to
                                make checkout faster.
                            </p>

                            <Link
                                href="/dashboard/customer/profile"
                                className={buttonVariants({
                                    className:
                                        "mt-5 bg-[#16A34A] text-white hover:bg-green-700",
                                })}
                            >
                                Add address
                            </Link>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
