
import { AlertCircle, RefreshCw } from "lucide-react";

type VillaErrorStateProps = {
    onRetry: () => void;
};

function VillaErrorState({ onRetry }: VillaErrorStateProps) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-red-100 bg-red-50/50 px-4 py-10 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <AlertCircle size={30} className="text-red-500" />
            </div>

            <h3 className="text-base font-bold text-gray-800">
                دریافت اطلاعات با خطا مواجه شد!
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                متأسفانه در دریافت اطلاعات ویلاها مشکلی پیش اومده.
                لطفاً دوباره تلاش کن.
            </p>

            <button
                type="button"
                onClick={onRetry}
                className="mt-5 flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]"
            >
                <RefreshCw size={16} />
                تلاش مجدد
            </button>
        </div>
    );
}

export default VillaErrorState;
