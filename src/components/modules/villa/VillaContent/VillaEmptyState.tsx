
import { SearchX } from "lucide-react";

type VillaEmptyStateProps = {
    onReset: () => void;
};

function VillaEmptyState({ onReset }: VillaEmptyStateProps) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 px-4 py-10 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <SearchX size={30} className="text-gray-400" />
            </div>

            <h3 className="text-base font-bold text-[var(--text-primary)]">
                ویلایی پیدا نشد!
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text-secondary)]">
                متأسفانه با فیلترهای انتخاب‌شده ویلایی پیدا نکردیم.
                می‌تونی فیلترها رو تغییر بدی یا همه فیلترها رو پاک کنی.
            </p>

            <button
                type="button"
                onClick={onReset}
                className="mt-5 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]"
            >
                حذف همه فیلترها
            </button>
        </div>
    );
}

export default VillaEmptyState;
