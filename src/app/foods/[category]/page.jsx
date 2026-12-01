import { Suspense } from "react";
import CategoryContent from "./CategoryContent";

export default function CategoryPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
                    <p className="font-semibold text-gray-500">
                        Loading delicious foods...
                    </p>
                </div>
            }
        >
            <CategoryContent />
        </Suspense>
    );
}