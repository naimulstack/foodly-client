
"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import {
    Bell,
    ChevronRight,
    House,
    LogOut,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    UserRound,
} from "lucide-react";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "../../../components/ui/sheet";
import { Button } from "../../../components/ui/button";

import Logo from "../../Images/foodly_logo.png";
import { useSession, signOut } from "../../../lib/auth-client";

const SIDEBAR_STATE_EVENT = "foodly:sidebar-state";

function subscribeSidebarState(onChange) {
    window.addEventListener("storage", onChange);
    window.addEventListener(SIDEBAR_STATE_EVENT, onChange);

    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(SIDEBAR_STATE_EVENT, onChange);
    };
}

function readSidebarState(storageKey) {
    if (!storageKey) return false;

    try {
        return window.localStorage.getItem(storageKey) === "1";
    } catch {
        return false;
    }
}

function NavItem({ item, pathname, collapsed, onNavigate }) {
    const Icon = item.icon;

    const active = item.exact
        ? pathname === item.href
        : pathname === item.href || pathname.startsWith(`${item.href}/`);

    return (
        <Link
            href={item.href}
            onClick={onNavigate}
            title={collapsed ? item.title : undefined}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active
                    ? "bg-green-50 text-green-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                } ${collapsed ? "justify-center" : ""}`}
        >
            <Icon size={19} className="shrink-0" />

            {!collapsed && <span className="truncate">{item.title}</span>}

            {!collapsed && active && (
                <ChevronRight size={16} className="ml-auto shrink-0" />
            )}
        </Link>
    );
}

function SidebarBody({
    menuItems,
    pathname,
    collapsed,
    user,
    onNavigate,
    onLogout,
    footerNote,
}) {
    const avatar = user?.image ? (
        <Image
            src={user.image}
            alt="Profile"
            width={40}
            height={40}
            unoptimized
            className="h-full w-full object-cover"
        />
    ) : (
        <UserRound size={20} className="text-green-700" />
    );

    return (
        <div className="flex h-full flex-col">
            {/* Logo */}
            <Link
                href={menuItems[0]?.href ?? "/"}
                onClick={onNavigate}
                className="flex h-16 shrink-0 items-center justify-center border-b border-gray-100 px-3"
            >
                {collapsed ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A] text-lg font-extrabold text-white">
                        F
                    </span>
                ) : (
                    <Image
                        src={Logo}
                        alt="Foodly Logo"
                        width={130}
                        height={46}
                        priority
                        className="h-10 w-auto object-contain"
                    />
                )}
            </Link>

            {/* Menu */}
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                {menuItems.map((item) => (
                    <NavItem
                        key={item.href}
                        item={item}
                        pathname={pathname}
                        collapsed={collapsed}
                        onNavigate={onNavigate}
                    />
                ))}
            </nav>

            {/* User / Logout */}
            <div className="shrink-0 border-t border-gray-100 p-3">
                {collapsed ? (
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-green-600 bg-green-50">
                            {avatar}
                        </div>

                        <button
                            type="button"
                            onClick={onLogout}
                            title="Logout"
                            aria-label="Logout"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50"
                        >
                            <LogOut size={17} />
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-2.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-green-600 bg-green-50">
                                {avatar}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-gray-800">
                                    {user?.name ?? "Guest user"}
                                </p>

                                <p className="truncate text-xs capitalize text-gray-500">
                                    {user?.role ?? "no role"}
                                </p>
                            </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                            <Link
                                href="/"
                                onClick={onNavigate}
                                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                            >
                                <House size={15} />
                                Back to site
                            </Link>

                            <button
                                type="button"
                                onClick={onLogout}
                                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
                            >
                                <LogOut size={15} />
                                Logout
                            </button>
                        </div>
                    </>
                )}
            </div>

            {!collapsed && footerNote && (
                <p className="shrink-0 border-t border-gray-100 px-4 py-3 text-[11px] text-gray-400">
                    {footerNote}
                </p>
            )}
        </div>
    );
}

export default function DashboardShell({
    title,
    subtitle,
    menuItems,
    storageKey,
    profileHref,
    footerNote,
    children,
}) {
    const pathname = usePathname();
    const router = useRouter();

    const { data: session } = useSession();
    const user = session?.user;

    const [mobileOpen, setMobileOpen] = useState(false);

    // Read from localStorage through an external store so the saved state
    // survives refresh without causing a hydration mismatch.
    const collapsed = useSyncExternalStore(
        subscribeSidebarState,
        () => readSidebarState(storageKey),
        () => false
    );

    const toggleSidebar = () => {
        if (!storageKey) return;

        try {
            window.localStorage.setItem(storageKey, collapsed ? "0" : "1");
        } catch {
            return;
        }

        window.dispatchEvent(new Event(SIDEBAR_STATE_EVENT));
    };

    const handleLogout = async () => {
        await signOut();
        setMobileOpen(false);
        router.push("/login");
        router.refresh();
    };

    const closeMobile = () => setMobileOpen(false);

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Desktop sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 hidden border-r border-gray-200 bg-white transition-[width] duration-300 lg:flex lg:flex-col ${collapsed ? "w-20" : "w-64"
                    }`}
            >
                <SidebarBody
                    menuItems={menuItems}
                    pathname={pathname}
                    collapsed={collapsed}
                    user={user}
                    onLogout={handleLogout}
                    footerNote={footerNote}
                />
            </aside>

            {/* Mobile sidebar */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent side="left" className="w-72 p-0 sm:max-w-72">
                    <SheetHeader className="sr-only">
                        <SheetTitle>{title} navigation</SheetTitle>
                        <SheetDescription>
                            Dashboard menu for {title}
                        </SheetDescription>
                    </SheetHeader>

                    <SidebarBody
                        menuItems={menuItems}
                        pathname={pathname}
                        collapsed={false}
                        user={user}
                        onNavigate={closeMobile}
                        onLogout={handleLogout}
                        footerNote={footerNote}
                    />
                </SheetContent>
            </Sheet>

            {/* Content */}
            <div
                className={`flex min-h-screen flex-col transition-[padding] duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"
                    }`}
            >
                <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-gray-200 bg-white/95 px-4 backdrop-blur sm:px-6">

                    {/* Mobile toggle */}
                    <Button
                        variant="outline"
                        size="icon"
                        className="lg:hidden"
                        aria-label="Open sidebar"
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu size={20} />
                    </Button>

                    {/* Desktop toggle */}
                    <Button
                        variant="outline"
                        size="icon"
                        className="hidden lg:inline-flex"
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        onClick={toggleSidebar}
                    >
                        {collapsed ? (
                            <PanelLeftOpen size={20} />
                        ) : (
                            <PanelLeftClose size={20} />
                        )}
                    </Button>

                    <div className="min-w-0">
                        <h1 className="truncate text-lg font-bold text-gray-800">
                            {title}
                        </h1>

                        {subtitle && (
                            <p className="hidden truncate text-xs text-gray-500 sm:block">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <div className="ml-auto flex items-center gap-2 sm:gap-3">
                        <Link
                            href="/"
                            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 sm:flex"
                        >
                            <House size={17} />
                            Back to site
                        </Link>

                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Notifications"
                        >
                            <Bell size={20} />
                        </Button>

                        {profileHref && (
                            <Link
                                href={profileHref}
                                title="My Profile"
                                className="block rounded-full transition hover:ring-4 hover:ring-green-100"
                            >
                                <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-green-600 bg-green-50">
                                    {user?.image ? (
                                        <Image
                                            src={user.image}
                                            alt="Profile"
                                            width={44}
                                            height={44}
                                            unoptimized
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <UserRound size={23} className="text-green-700" />
                                    )}
                                </div>
                            </Link>
                        )}
                    </div>
                </header>

                <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
