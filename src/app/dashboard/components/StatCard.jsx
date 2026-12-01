const tones = {
    green: "bg-green-50 text-green-700",
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    rose: "bg-rose-50 text-rose-600",
};

export default function StatCard({
    label,
    value,
    hint,
    icon: Icon,
    tone = "green",
    loading = false,
}) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-500">
                        {label}
                    </p>

                    {loading ? (
                        <div className="mt-3 h-8 w-20 animate-pulse rounded-lg bg-gray-100" />
                    ) : (
                        <p className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
                            {value}
                        </p>
                    )}

                    {hint && (
                        <p className="mt-1 text-xs text-gray-400">{hint}</p>
                    )}
                </div>

                {Icon && (
                    <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                            tones[tone] ?? tones.green
                        }`}
                    >
                        <Icon size={22} />
                    </div>
                )}
            </div>
        </div>
    );
}
