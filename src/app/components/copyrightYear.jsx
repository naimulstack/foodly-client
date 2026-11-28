"use client";

import { useEffect, useState } from "react";

export default function CopyrightYear() {
    const [year, setYear] = useState("");

    // Read the current year in the browser only. Calling new Date()
    // during prerender is not allowed when cacheComponents is enabled.
    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return <>{year}</>;
}
