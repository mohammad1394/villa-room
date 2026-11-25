
function VillaSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-gray-200"
                >
                    <div className="h-[220px] animate-pulse bg-gray-200" />

                    <div className="space-y-4 p-4">
                        <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />

                        <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />

                        <div className="h-4 w-full animate-pulse rounded bg-gray-200" />

                        <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default VillaSkeleton;
