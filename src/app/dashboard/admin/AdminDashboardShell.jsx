"use client";

import DashboardShell from "../components/DashboardShell";
import { adminMenu } from "./menu";

export default function AdminDashboardShell({ children }) {
    return (
        <DashboardShell
            title="Foodly Admin"
            subtitle="Marketplace Management"
            menuItems={adminMenu}
            storageKey="foodly-admin-sidebar"
            profileHref="/dashboard/admin/profile"
            footerNote="Foodly Admin Panel"
        >
            {children}
        </DashboardShell>
    );
}
