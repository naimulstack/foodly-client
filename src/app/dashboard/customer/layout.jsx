import CustomerDashboardShell from "./CustomerDashboardShell";

export default function CustomerLayout({ children }) {
    return (
        <CustomerDashboardShell>{children}</CustomerDashboardShell>
    );
}
