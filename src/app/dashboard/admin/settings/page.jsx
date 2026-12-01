"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import {
    BellRing,
    Save,
    ShieldCheck,
    Store,
    Truck,
} from "lucide-react";

import PageHeader from "../../components/PageHeader";

const initialSettings = {
    marketplaceName: "Foodly",
    supportEmail: "support@foodly.com",
    deliveryFee: "40",
    minimumOrder: "150",
    openForOrders: true,
    emailNotifications: true,
};

function Toggle({ checked, onChange, label, description }) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-4">
            <div>
                <p className="text-sm font-semibold text-gray-800">{label}</p>
                <p className="mt-0.5 text-xs text-gray-500">{description}</p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label}
                onClick={() => onChange(!checked)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    checked ? "bg-[#16A34A]" : "bg-gray-300"
                }`}
            >
                <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        checked ? "left-[22px]" : "left-0.5"
                    }`}
                />
            </button>
        </div>
    );
}

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState(initialSettings);
    const [saving, setSaving] = useState(false);

    const update = (name, value) => {
        setSettings((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setSaving(true);

        window.setTimeout(() => {
            setSaving(false);
            toast.success("Settings saved for this session");
        }, 400);
    };

    return (
        <div>
            <PageHeader
                eyebrow="Configuration"
                title="Settings"
                description="Marketplace preferences for delivery, support and notifications."
            />

            <form
                onSubmit={handleSubmit}
                className="grid gap-6 lg:grid-cols-3"
            >
                <div className="space-y-6 lg:col-span-2">
                    {/* Store details */}
                    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                                <Store size={22} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    Store details
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Basic information shown to customers.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="marketplaceName"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Marketplace name
                                </label>

                                <input
                                    id="marketplaceName"
                                    value={settings.marketplaceName}
                                    onChange={(event) =>
                                        update(
                                            "marketplaceName",
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#16A34A] focus:bg-white"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="supportEmail"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Support email
                                </label>

                                <input
                                    id="supportEmail"
                                    type="email"
                                    value={settings.supportEmail}
                                    onChange={(event) =>
                                        update(
                                            "supportEmail",
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#16A34A] focus:bg-white"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Delivery */}
                    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                <Truck size={22} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    Delivery
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Default charges used at checkout.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="deliveryFee"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Default delivery fee
                                </label>

                                <input
                                    id="deliveryFee"
                                    type="number"
                                    min="0"
                                    value={settings.deliveryFee}
                                    onChange={(event) =>
                                        update(
                                            "deliveryFee",
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#16A34A] focus:bg-white"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="minimumOrder"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Minimum order amount
                                </label>

                                <input
                                    id="minimumOrder"
                                    type="number"
                                    min="0"
                                    value={settings.minimumOrder}
                                    onChange={(event) =>
                                        update(
                                            "minimumOrder",
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#16A34A] focus:bg-white"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Toggles */}
                    <section className="space-y-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <ShieldCheck size={22} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    Availability & alerts
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Control ordering and admin notifications.
                                </p>
                            </div>
                        </div>

                        <div className="pt-2">
                            <Toggle
                                label="Accept new orders"
                                description="Turn off to pause checkout across the marketplace."
                                checked={settings.openForOrders}
                                onChange={(value) =>
                                    update("openForOrders", value)
                                }
                            />
                        </div>

                        <Toggle
                            label="Email notifications"
                            description="Receive an email when a new review or order arrives."
                            checked={settings.emailNotifications}
                            onChange={(value) =>
                                update("emailNotifications", value)
                            }
                        />
                    </section>
                </div>

                {/* Side panel */}
                <aside className="h-fit space-y-4">
                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                            <BellRing size={22} />
                        </div>

                        <h3 className="mt-4 font-bold text-gray-800">
                            Save your changes
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Settings are not connected to the backend yet.
                            Changes stay on this screen until you leave.
                        </p>

                        <button
                            type="submit"
                            disabled={saving}
                            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Save size={17} />
                            {saving ? "Saving..." : "Save changes"}
                        </button>
                    </div>
                </aside>
            </form>
        </div>
    );
}
