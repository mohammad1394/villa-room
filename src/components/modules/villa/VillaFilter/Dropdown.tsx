import {Check} from "lucide-react";

type FilterOption = {
    label: string;
    value: string;
};

type DropdownProps = {
    options: (string | FilterOption)[];
    value: string;
    onChange: (value: string) => void;
};


export function Dropdown({options, value, onChange}: DropdownProps)
    {
    return (
        <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[190px] overflow-hidden rounded-[10px] border border-[#D9E0E5] bg-white p-1.5 shadow-[0_8px_30px_rgba(23,43,58,0.12)]">
            {options.map((option) => {
                const optionValue =
                    typeof option === "string" ? option : option.value;

                const optionLabel =
                    typeof option === "string" ? option : option.label;

                const selected = optionValue === value;

                return (
                    <button
                        key={optionValue}
                        type="button"
                        onClick={() => onChange(optionValue)}
                        className={`
                            flex w-full items-center justify-between
                            rounded-[7px] px-3 py-2.5 text-right
                            text-[11px] transition
                            ${
                            selected
                                ? "bg-[#F5F7F8] font-semibold text-[#203140]"
                                : "text-[#66727D] hover:bg-[#F5F7F8]"
                        }
                        `}
                    >
                        <span>{optionLabel}</span>

                        {selected && (
                            <Check size={14} className="text-[#203140]" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
