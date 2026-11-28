
"use client";

import { useEffect, useState } from "react";
import {
    User,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    Venus,
    Camera,
    Pencil,
    Save,
    X,
    ShieldCheck,
    UserRound,
    LoaderCircle,
    MapPinned,
} from "lucide-react";

import { useSession } from "../../lib/auth-client";
import { toast } from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialProfile = {
    phone: "",
    gender: "Male",
    dateOfBirth: "",
    division: "",
    district: "",
    area: "",
    street: "",
    postalCode: "",
    image: "",
};

export default function ProfilePage() {
    const { data: session, isPending } = useSession();

    const user = session?.user;
    const userId = user?.id;

    const [profile, setProfile] = useState(initialProfile);
    const [savedProfile, setSavedProfile] = useState(initialProfile);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editMode, setEditMode] = useState(false);

    // Load Profile
    useEffect(() => {
        if (isPending) return;

        if (!userId) {
            setLoading(false);
            return;
        }

        let isMounted = true;

        const fetchProfile = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/user-profile/${encodeURIComponent(userId)}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load profile");
                }

                const data = await response.json();

                const userProfile = {
                    ...initialProfile,
                    ...(data || {}),
                    image: data?.image || user?.image || "",
                };

                if (isMounted) {
                    setProfile(userProfile);
                    setSavedProfile(userProfile);
                }
            } catch (error) {
                console.error("Profile loading error:", error);
                toast.error("Could not load profile");
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProfile();

        return () => {
            isMounted = false;
        };
    }, [userId, isPending, user?.image]);

    // Handle Input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle Profile Image
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
            toast.error("Image size must be less than 2MB");
            e.target.value = "";
            return;
        }

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image");
            e.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setProfile((prev) => ({
                ...prev,
                image: reader.result,
            }));
        };

        reader.readAsDataURL(file);
    };

    // Remove Profile Image
    const handleRemoveImage = () => {
        setProfile((prev) => ({
            ...prev,
            image: "",
        }));
    };

    // Save Profile
    const handleSave = async () => {
        if (!userId) {
            toast.error("Please login first");
            return;
        }

        setSaving(true);

        try {
            const response = await fetch(`${API_URL}/user-profile`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...profile,
                    userId,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                toast.error(data.message || "Profile update failed");
                return;
            }

            setSavedProfile({ ...profile });
            setEditMode(false);

            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Profile save error:", error);
            toast.error("Something went wrong!");
        } finally {
            setSaving(false);
        }
    };

    // Cancel Editing
    const handleCancel = () => {
        setProfile({ ...savedProfile });
        setEditMode(false);
    };

    if (isPending || loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <LoaderCircle className="h-9 w-9 animate-spin text-[#16A34A]" />
                    <p className="text-sm font-medium text-gray-500">
                        Loading your profile...
                    </p>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4">
                <div className="text-center">
                    <UserRound className="mx-auto mb-4 h-14 w-14 text-gray-300" />
                    <h2 className="text-2xl font-bold text-gray-800">
                        Please Login
                    </h2>
                    <p className="mt-2 text-gray-500">
                        Login to view and manage your profile.
                    </p>
                    <a
                        href="/login"
                        className="mt-6 inline-block rounded-xl bg-[#16A34A] px-6 py-3 font-semibold text-white transition hover:bg-green-700"
                    >
                        Login Now
                    </a>
                </div>
            </div>
        );
    }

    const profileImage = profile.image || user.image;

    return (
        <main className="min-h-screen bg-[#F8FAFC] px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold text-[#16A34A]">
                        MY ACCOUNT
                    </p>

                    <h1 className="text-3xl font-extrabold text-[#1F2937] sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage your personal information and delivery address.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">

                    {/* Profile Sidebar */}
                    <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                        <div className="flex flex-col items-center text-center">

                            {/* Profile Image */}
                            <div className="relative">
                                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-green-50 bg-gray-100">
                                    {profileImage ? (
                                        <img
                                            src={profileImage}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <UserRound className="h-16 w-16 text-gray-400" />
                                    )}
                                </div>

                                {editMode && (
                                    <label
                                        htmlFor="profileImage"
                                        className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#16A34A] text-white shadow-md transition hover:bg-green-700"
                                    >
                                        <Camera size={18} />
                                        <input
                                            id="profileImage"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>

                            <h2 className="mt-5 text-xl font-bold text-[#1F2937]">
                                {user.name || "Foodly User"}
                            </h2>

                            <p className="mt-1 break-all text-sm text-gray-500">
                                {user.email}
                            </p>

                            {editMode && profile.image && (
                                <button
                                    type="button"
                                    onClick={handleRemoveImage}
                                    className="mt-3 text-sm font-medium text-red-500 hover:text-red-600"
                                >
                                    Remove Photo
                                </button>
                            )}

                            <div className="mt-5 flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                                <ShieldCheck size={17} />
                                Verified Account
                            </div>
                        </div>

                        <div className="my-6 border-t border-gray-100" />

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <User size={18} className="text-[#16A34A]" />
                                Customer Account
                            </div>

                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Mail size={18} className="text-[#16A34A]" />
                                {user.emailVerified
                                    ? "Email Verified"
                                    : "Email Not Verified"}
                            </div>

                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <CalendarDays size={18} className="text-[#16A34A]" />
                                Member Since{" "}
                                {user.createdAt
                                    ? new Date(user.createdAt).toLocaleDateString()
                                    : "Recently"}
                            </div>
                        </div>
                    </aside>

                    {/* Profile Information */}
                    <section className="space-y-7 lg:col-span-2">

                        {/* Personal Information */}
                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

                            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-xl font-bold text-[#1F2937]">
                                        Personal Information
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Your basic personal details.
                                    </p>
                                </div>

                                {!editMode && (
                                    <button
                                        onClick={() => setEditMode(true)}
                                        className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-[#16A34A] transition hover:bg-green-100"
                                    >
                                        <Pencil size={16} />
                                        Edit Profile
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {/* Full Name */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <input
                                            value={user.name || ""}
                                            readOnly
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <input
                                            value={user.email || ""}
                                            readOnly
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <input
                                            name="phone"
                                            value={profile.phone}
                                            onChange={handleChange}
                                            readOnly={!editMode}
                                            placeholder="Enter phone number"
                                            className={`w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#16A34A] ${
                                                editMode
                                                    ? "bg-white"
                                                    : "bg-gray-50 text-gray-500"
                                            }`}
                                        />
                                    </div>
                                </div>

                                {/* Gender */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Gender
                                    </label>
                                    <div className="relative">
                                        <Venus className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <select
                                            name="gender"
                                            value={profile.gender}
                                            onChange={handleChange}
                                            disabled={!editMode}
                                            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                        >
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                            <option value="Prefer not to say">
                                                Prefer not to say
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                {/* Date of Birth */}
                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Date of Birth
                                    </label>
                                    <div className="relative">
                                        <CalendarDays className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="date"
                                            name="dateOfBirth"
                                            value={profile.dateOfBirth}
                                            onChange={handleChange}
                                            readOnly={!editMode}
                                            disabled={!editMode}
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Address Information */}
                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

                            <div className="mb-7">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#FF6B00]">
                                        <MapPinned size={22} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-[#1F2937]">
                                            Delivery Address
                                        </h2>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Where should we deliver your food?
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {/* Division */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Division
                                    </label>
                                    <input
                                        name="division"
                                        value={profile.division}
                                        onChange={handleChange}
                                        readOnly={!editMode}
                                        placeholder="Enter division"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                        disabled={!editMode}
                                    />
                                </div>

                                {/* District */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        District
                                    </label>
                                    <input
                                        name="district"
                                        value={profile.district}
                                        onChange={handleChange}
                                        readOnly={!editMode}
                                        placeholder="Enter district"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                        disabled={!editMode}
                                    />
                                </div>

                                {/* Area */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Area / Upazila
                                    </label>
                                    <input
                                        name="area"
                                        value={profile.area}
                                        onChange={handleChange}
                                        readOnly={!editMode}
                                        placeholder="Enter area"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                        disabled={!editMode}
                                    />
                                </div>

                                {/* Postal Code */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Postal Code
                                    </label>
                                    <input
                                        name="postalCode"
                                        value={profile.postalCode}
                                        onChange={handleChange}
                                        readOnly={!editMode}
                                        placeholder="Enter postal code"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                        disabled={!editMode}
                                    />
                                </div>

                                {/* Street */}
                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Street Address
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                                        <textarea
                                            name="street"
                                            value={profile.street}
                                            onChange={handleChange}
                                            readOnly={!editMode}
                                            placeholder="House number, road, street..."
                                            rows={3}
                                            className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#16A34A] disabled:text-gray-500"
                                            disabled={!editMode}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Save and Cancel Buttons */}
                        {editMode && (
                            <div className="flex flex-wrap justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    disabled={saving}
                                    className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                                >
                                    <X size={17} />
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="flex items-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving ? (
                                        <>
                                            <LoaderCircle size={18} className="animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}
