"use client";

import DashboardShell from "../components/DashboardShell";
import { customerMenu } from "./menu";

export default function CustomerDashboardShell({ children }) {
    return (
        <DashboardShell
            title="Foodly"
            subtitle="Customer Dashboard"
            menuItems={customerMenu}
            storageKey="foodly-customer-sidebar"
            profileHref="/dashboard/customer/profile"
            footerNote="Foodly Customer"
        >
            {children}
        </DashboardShell>
    );
}
