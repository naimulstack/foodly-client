"use client";

import { Search } from "lucide-react";

export default function SearchInput({
    value,
    onChange,
    placeholder = "Search...",
    className = "",
}) {
    return (
        <div className={`relative w-full sm:w-72 ${className}`}>
            <Search
                size={17}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-700 outline-none transition focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
            />
        </div>
    );
}
