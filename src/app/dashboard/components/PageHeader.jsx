export default function PageHeader({
    eyebrow = "Admin",
    title,
    description,
    action,
}) {
    return (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
                {eyebrow && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#16A34A]">
                        {eyebrow}
                    </p>
                )}

                <h2 className="mt-1 text-2xl font-bold text-gray-800 sm:text-3xl">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        {description}
                    </p>
                )}
            </div>

            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
