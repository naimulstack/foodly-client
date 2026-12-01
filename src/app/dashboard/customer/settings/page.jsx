"use client";

import { useState } from "react";
import { BellRing, Save } from "lucide-react";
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
        name: "orderUpdates",
        title: "Order updates",
        description: "Get status updates for every order.",
        enabled: true,
    },
    {
        name: "offers",
        title: "Offers & discounts",
        description: "Hear about deals from nearby restaurants.",
        enabled: false,
    },
    {
        name: "sms",
        title: "SMS alerts",
        description: "Receive delivery updates by text message.",
        enabled: true,
    },
];

export default function CustomerSettingsPage() {
    const [settings, setSettings] = useState(() =>
        Object.fromEntries(rows.map((row) => [row.name, row.enabled]))
    );

    const toggle = (name) =>
        setSettings((prev) => ({ ...prev, [name]: !prev[name] }));

    return (
        <div>
            <PageHeader
                eyebrow="Account"
                title="Settings"
                description="Choose how Foodly keeps in touch with you."
            />

            <Card className="max-w-2xl border border-gray-100 bg-white ring-0">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                            <BellRing size={22} />
                        </span>

                        <div>
                            <CardTitle>Notifications</CardTitle>
                            <CardDescription>
                                Pick the updates you care about.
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
                        onClick={() =>
                            toast.success("Notification preferences saved")
                        }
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
