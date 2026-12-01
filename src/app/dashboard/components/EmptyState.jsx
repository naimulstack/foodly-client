import { Inbox } from "lucide-react";

export default function EmptyState({
    icon: Icon = Inbox,
    title,
    description,
    action,
    className = "",
}) {
    return (
        <div
            className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center ${className}`}
        >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-[#16A34A]">
                <Icon size={26} />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-gray-800">
                {title}
            </h3>

            {description && (
                <p className="mt-1 max-w-md text-sm text-gray-500">
                    {description}
                </p>
            )}

            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
