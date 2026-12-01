import {
    ChartNoAxesCombined,
    LayoutDashboard,
    Settings,
    ShoppingBag,
    Star,
    Store,
    UserRound,
    Utensils,
} from "lucide-react";

export const restaurantOwnerMenu = [
    {
        title: "Dashboard",
        href: "/dashboard/restaurantowner",
        icon: LayoutDashboard,
        exact: true,
    },
    {
        title: "My Restaurant",
        href: "/dashboard/restaurantowner/restaurant",
        icon: Store,
    },
    {
        title: "Menu",
        href: "/dashboard/restaurantowner/menu",
        icon: Utensils,
    },
    {
        title: "Orders",
        href: "/dashboard/restaurantowner/orders",
        icon: ShoppingBag,
    },
    {
        title: "Reviews",
        href: "/dashboard/restaurantowner/reviews",
        icon: Star,
    },
    {
        title: "Analytics",
        href: "/dashboard/restaurantowner/analytics",
        icon: ChartNoAxesCombined,
    },
    {
        title: "Profile",
        href: "/dashboard/restaurantowner/profile",
        icon: UserRound,
    },
    {
        title: "Settings",
        href: "/dashboard/restaurantowner/settings",
        icon: Settings,
    },
];
