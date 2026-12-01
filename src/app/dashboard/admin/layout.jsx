import AdminDashboardShell from "./AdminDashboardShell";

export default function AdminLayout({ children }) {
    return (
        <AdminDashboardShell>
            {children}
        </AdminDashboardShell>
    );
}