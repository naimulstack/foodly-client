import {
    ChartNoAxesCombined,
    LayoutDashboard,
    Settings,
    ShoppingBag,
    Star,
    Store,
    Tags,
    UserRound,
    Users,
    Utensils,
    Wallet,
} from "lucide-react";

export const adminMenu = [
    {
        title: "Dashboard",
        href: "/dashboard/admin",
        icon: LayoutDashboard,
        exact: true,
    },
    {
        title: "Users",
        href: "/dashboard/admin/users",
        icon: Users,
    },
    {
        title: "Restaurants",
        href: "/dashboard/admin/restaurants",
        icon: Store,
    },
    {
        title: "Foods",
        href: "/dashboard/admin/foods",
        icon: Utensils,
    },
    {
        title: "Categories",
        href: "/dashboard/admin/categories",
        icon: Tags,
    },
    {
        title: "Orders",
        href: "/dashboard/admin/orders",
        icon: ShoppingBag,
    },
    {
        title: "Reviews",
        href: "/dashboard/admin/reviews",
        icon: Star,
    },
    {
        title: "Payments",
        href: "/dashboard/admin/payments",
        icon: Wallet,
    },
    {
        title: "Analytics",
        href: "/dashboard/admin/analytics",
        icon: ChartNoAxesCombined,
    },
    {
        title: "Settings",
        href: "/dashboard/admin/settings",
        icon: Settings,
    },
    {
        title: "Profile",
        href: "/dashboard/admin/profile",
        icon: UserRound,
    },
];
