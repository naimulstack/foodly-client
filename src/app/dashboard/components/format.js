export function formatCurrency(value) {
    const amount = Number(value);

    if (!Number.isFinite(amount)) return "\u09F30";

    return `\u09F3${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatDate(value) {
    if (!value) return "\u2014";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "\u2014";

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export function initials(name = "") {
    return (
        name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() ?? "")
            .join("") || "U"
    );
}
