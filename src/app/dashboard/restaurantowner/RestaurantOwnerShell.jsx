"use client";

import DashboardShell from "../components/DashboardShell";
import { restaurantOwnerMenu } from "./menu";

export default function RestaurantOwnerShell({ children }) {
    return (
        <DashboardShell
            title="Foodly Partner"
            subtitle="Restaurant Dashboard"
            menuItems={restaurantOwnerMenu}
            storageKey="foodly-owner-sidebar"
            profileHref="/dashboard/restaurantowner/profile"
            footerNote="Foodly Restaurant Panel"
        >
            {children}
        </DashboardShell>
    );
}
