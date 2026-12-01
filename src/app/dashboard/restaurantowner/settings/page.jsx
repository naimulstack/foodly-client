"use client";

import { useState } from "react";
import { Save, Store } from "lucide-react";
import { toast } from "react-hot-toast";

import PageHeader from "../../components/PageHeader";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Switch } from "../../../../components/ui/switch";

const rows = [
    {
        name: "acceptingOrders",
        title: "Accepting orders",
        description: "Pause this to stop new orders for today.",
        enabled: true,
    },
    {
        name: "orderAlerts",
        title: "New order alerts",
        description: "Get a notification for every new order.",
        enabled: true,
    },
    {
        name: "reviewAlerts",
        title: "Review alerts",
        description: "Know as soon as a customer leaves feedback.",
        enabled: false,
    },
];

export default function RestaurantSettingsPage() {
    const [settings, setSettings] = useState(() =>
        Object.fromEntries(rows.map((row) => [row.name, row.enabled]))
    );

    const toggle = (name) =>
        setSettings((prev) => ({ ...prev, [name]: !prev[name] }));

    return (
        <div>
            <PageHeader
                eyebrow="Configuration"
                title="Settings"
                description="Control how your restaurant runs on Foodly."
            />

            <Card className="max-w-2xl border border-gray-100 bg-white ring-0">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <Store size={22} />
                        </span>

                        <div>
                            <CardTitle>Store controls</CardTitle>
                            <CardDescription>
                                Availability and notifications.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="space-y-3">
                    {rows.map((row) => (
                        <div
                            key={row.name}
                            className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-4"
                        >
                            <div>
                                <p className="text-sm font-semibold text-gray-800">
                                    {row.title}
                                </p>
                                <p className="mt-0.5 text-xs text-gray-500">
                                    {row.description}
                                </p>
                            </div>

                            <Switch
                                checked={settings[row.name]}
                                onCheckedChange={() => toggle(row.name)}
                                className="data-checked:bg-[#16A34A]"
                            />
                        </div>
                    ))}
                </CardContent>

                <CardFooter className="justify-end border-t border-gray-100 bg-gray-50">
                    <Button
                        type="button"
                        onClick={() => toast.success("Restaurant settings saved")}
                        className="bg-[#16A34A] text-white hover:bg-green-700"
                    >
                        <Save size={16} />
                        Save changes
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
