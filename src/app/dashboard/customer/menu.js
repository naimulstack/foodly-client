import {
    Heart,
    LayoutDashboard,
    MapPin,
    Settings,
    ShoppingBag,
    UserRound,
} from "lucide-react";

export const customerMenu = [
    {
        title: "Dashboard",
        href: "/dashboard/customer",
        icon: LayoutDashboard,
        exact: true,
    },
    {
        title: "My Orders",
        href: "/dashboard/customer/orders",
        icon: ShoppingBag,
    },
    {
        title: "Addresses",
        href: "/dashboard/customer/addresses",
        icon: MapPin,
    },
    {
        title: "Wishlist",
        href: "/dashboard/customer/wishlist",
        icon: Heart,
    },
    {
        title: "Profile",
        href: "/dashboard/customer/profile",
        icon: UserRound,
    },
    {
        title: "Settings",
        href: "/dashboard/customer/settings",
        icon: Settings,
    },
];
