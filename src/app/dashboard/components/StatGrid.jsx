import { Card, CardContent } from "../../../components/ui/card";
import { Skeleton } from "../../../components/ui/skeleton";

const tones = {
    green: "bg-green-50 text-green-700",
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
};

export default function StatGrid({ stats, loading = false }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={stat.label}
                        className="border border-gray-100 bg-white ring-0"
                    >
                        <CardContent className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-gray-500">
                                    {stat.label}
                                </p>

                                {loading ? (
                                    <Skeleton className="mt-3 h-8 w-20 bg-gray-100" />
                                ) : (
                                    <p className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
                                        {stat.value}
                                    </p>
                                )}

                                {stat.hint && (
                                    <p className="mt-1 text-xs text-gray-400">
                                        {stat.hint}
                                    </p>
                                )}
                            </div>

                            {Icon && (
                                <span
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                        tones[stat.tone] ?? tones.green
                                    }`}
                                >
                                    <Icon size={22} />
                                </span>
                            )}
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
