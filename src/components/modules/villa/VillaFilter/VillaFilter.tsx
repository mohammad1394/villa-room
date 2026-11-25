"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    ChevronDown,
    MapPin,
    Home,
    Users,
    WalletCards,
    SlidersHorizontal,
    Grid2X2,
    List,
} from "lucide-react";
import {Dropdown} from "@/components/modules/villa/VillaFilter/Dropdown";
import type { VillaFilters } from "@/lib/query-keys";

type ViewMode = "grid" | "list";

type FilterType =
    | "location"
    | "villaType"
    | "guests"
    | "price"
    | "sort"
    | null;

type FilterButtonProps = {
    title: string;
    icon: React.ReactNode;
    value?: string;
    isOpen: boolean;
    onClick: () => void;
};


type VillaFilterProps = {
    villasCount: number;
    viewMode: ViewMode;
    setViewMode: React.Dispatch<React.SetStateAction<ViewMode>>;
    onFilterChange: (filters: VillaFilters) => void;
};

const locations = [
    { label: "همه موقعیت‌ها", value: "" },
    { label: "مازندران", value: "Mazandaran" },
    { label: "گیلان", value: "Gilan" },
];

const villaTypes = [
    { label: "همه نوع ویلا", value: "" },
    { label: "جنگلی", value: "forest" },
    { label: "ساحلی", value: "beach" },
    { label: "استخردار", value: "pool" },
    { label: "کوهستانی", value: "mountain" },
];

const guestOptions = [
    "همه",
    "۱ تا ۲ نفر",
    "۳ تا ۴ نفر",
    "۵ تا ۸ نفر",
    "بیشتر از ۸ نفر",
];

const priceOptions = [
    "همه قیمت‌ها",
    "زیر ۲ میلیون",
    "۲ تا ۵ میلیون",
    "۵ تا ۱۰ میلیون",
    "بیشتر از ۱۰ میلیون",
];

const sortOptions: {
    label: string;
    value: NonNullable<VillaFilters["sort"]>;
}[] = [
    { label: "جدیدترین", value: "newest" },
    { label: "ارزان‌ترین", value: "price_asc" },
    { label: "گران‌ترین", value: "price_desc" },
    { label: "بیشترین امتیاز", value: "rating_desc" },
];


function FilterButton({title, icon, value, isOpen, onClick}: FilterButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`
                flex
                h-[42px]
                w-full
                min-w-[120px]
                items-center
                justify-between
                gap-2
                rounded-[8px]
                border
                bg-white
                px-3
                transition-all

                ${
                isOpen
                    ? "border-[#203140] shadow-sm"
                    : "border-[#D9E0E5] hover:border-[#BFC8CF]"
            }
            `}
        >
            <div className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 text-[#203140]">
                    {icon}
                </span>

                <div className="flex min-w-0 flex-col items-start">
                    <span className="text-[8px] leading-none text-[#8A949C]">
                        {title}
                    </span>

                    <span className="mt-1 max-w-[85px] truncate text-[10px] font-semibold leading-none text-[#172B3A]">
                        {value || title}
                    </span>
                </div>
            </div>

            <ChevronDown
                size={14}
                strokeWidth={1.8}
                className={`
                    shrink-0
                    text-[#172B3A]
                    transition-transform
                    ${isOpen ? "rotate-180" : ""}
                `}
            />
        </button>
    );
}



function VillaFilter({
                         villasCount,
                         viewMode,
                         setViewMode,
                         onFilterChange,
                     }: VillaFilterProps) {
    const [openFilter, setOpenFilter] =
        useState<FilterType>(null);

    const [location, setLocation] = useState("");
    const [villaType, setVillaType] = useState("");

    const [guests, setGuests] =
        useState("همه");

    const [price, setPrice] =
        useState("همه قیمت‌ها");

    const [sort, setSort] = useState("newest");

    const filterRef = useRef<HTMLDivElement>(null);


    const getPriceRange = (value: string) => {
        switch (value) {
            case "زیر ۲ میلیون":
                return { maxPrice: 2_000_000 };

            case "۲ تا ۵ میلیون":
                return {
                    minPrice: 2_000_000,
                    maxPrice: 5_000_000,
                };

            case "۵ تا ۱۰ میلیون":
                return {
                    minPrice: 5_000_000,
                    maxPrice: 10_000_000,
                };

            case "بیشتر از ۱۰ میلیون":
                return { minPrice: 10_000_000 };

            default:
                return {};
        }
    };



    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                filterRef.current &&
                !filterRef.current.contains(
                    event.target as Node
                )
            ) {
                setOpenFilter(null);
            }
        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    const toggleFilter = (filter: FilterType) => {
        setOpenFilter((current) =>
            current === filter ? null : filter
        );
    };

    const getCapacityRange = (value: string) => {
        switch (value) {
            case "۱ تا ۲ نفر":
                return { minCapacity: 1, maxCapacity: 2 };

            case "۳ تا ۴ نفر":
                return { minCapacity: 3, maxCapacity: 4 };

            case "۵ تا ۸ نفر":
                return { minCapacity: 5, maxCapacity: 8 };

            case "بیشتر از ۸ نفر":
                return { minCapacity: 9 };

            default:
                return {};
        }
    };

    const handleFilterChange = (
        filter: FilterType,
        value: string
    ) => {
        if (filter === "location") {
            setLocation(value);
        }

        if (filter === "villaType") {
            setVillaType(value);
        }

        if (filter === "guests") {
            setGuests(value);
        }

        if (filter === "price") {
            setPrice(value);
        }

        if (filter === "sort") {
            setSort(value);
        }



        if (
            filter === "location" ||
            filter === "villaType" ||
            filter === "guests" ||
            filter === "price" ||
            filter === "sort"
        ) {
            const nextLocation =
                filter === "location" ? value : location;

            const nextVillaType =
                filter === "villaType" ? value : villaType;

            const nextGuests =
                filter === "guests" ? value : guests;

            const nextPrice =
                filter === "price" ? value : price;

            const nextSort =
                filter === "sort" ? value : sort;

            const capacityRange = getCapacityRange(nextGuests);
            const priceRange = getPriceRange(nextPrice);

            onFilterChange({
                province: nextLocation
                    ? nextLocation as "Mazandaran" | "Gilan"
                    : undefined,

                type: nextVillaType
                    ? nextVillaType as "forest" | "beach" | "pool" | "mountain"
                    : undefined,

                ...capacityRange,
                ...priceRange,

                sort: nextSort as NonNullable<VillaFilters["sort"]>,
            });
        }



        setOpenFilter(null);
    };

    const locationLabel =
        locations.find((item) => item.value === location)?.label ??
        "همه موقعیت‌ها";

    const villaTypeLabel =
        villaTypes.find((item) => item.value === villaType)?.label ??
        "همه نوع ویلا";

    return (
        <section
            ref={filterRef}
            dir="rtl"
            className="w-full py-5"
        >
            <div
                className="
                    flex
                    w-full
                    flex-wrap
                    items-center
                    gap-3
                "
            >
                {/* تعداد ویلا + Grid/List */}

                <div
                    className="
                        flex
                        h-[42px]
                        shrink-0
                        items-center
                        gap-2
                    "
                >
                    <span
                        className="
                            whitespace-nowrap
                            text-[12px]
                            font-semibold
                            text-[#172B3A]
                        "
                    >
                        {villasCount} ویلا
                    </span>

                    <div
                        className="
                            flex
                            h-[34px]
                            overflow-hidden
                            rounded-[8px]
                            border
                            border-[#D9E0E5]
                            bg-white
                        "
                    >
                        <button
                            type="button"
                            onClick={() =>
                                setViewMode("grid")
                            }
                            aria-label="نمایش شبکه‌ای"
                            className={`
                                flex
                                w-[34px]
                                items-center
                                justify-center
                                transition

                                ${
                                viewMode === "grid"
                                    ? "bg-[#172B3A] text-white"
                                    : "text-[#66727D] hover:bg-[#F5F7F8]"
                            }
                            `}
                        >
                            <Grid2X2 size={15} />
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setViewMode("list")
                            }
                            aria-label="نمایش لیستی"
                            className={`
                                flex
                                w-[34px]
                                items-center
                                justify-center
                                transition

                                ${
                                viewMode === "list"
                                    ? "bg-[#172B3A] text-white"
                                    : "text-[#66727D] hover:bg-[#F5F7F8]"
                            }
                            `}
                        >
                            <List size={16} />
                        </button>
                    </div>
                </div>

                {/* موقعیت */}

                <div className="relative w-[135px] shrink-0">
                    <FilterButton
                        title="موقعیت"
                        value={locationLabel}
                        icon={<MapPin size={16} />}
                        isOpen={
                            openFilter === "location"
                        }
                        onClick={() =>
                            toggleFilter("location")
                        }
                    />

                    {openFilter === "location" && (
                        <Dropdown
                            options={locations}
                            value={location}
                            onChange={(value) =>
                                handleFilterChange("location", value)
                            }
                        />
                    )}
                </div>

                {/* نوع ویلا */}

                <div className="relative w-[135px] shrink-0">
                    <FilterButton
                        title="نوع ویلا"
                        value={villaTypeLabel}
                        icon={<Home size={16} />}
                        isOpen={
                            openFilter === "villaType"
                        }
                        onClick={() =>
                            toggleFilter("villaType")
                        }
                    />

                    {openFilter === "villaType" && (
                        <Dropdown
                            options={villaTypes}
                            value={villaType}
                            onChange={(value) =>
                                handleFilterChange("villaType", value)
                            }
                        />
                    )}
                </div>

                {/* تعداد نفرات */}

                <div className="relative w-[135px] shrink-0">
                    <FilterButton
                        title="تعداد نفرات"
                        value={guests}
                        icon={<Users size={16} />}
                        isOpen={
                            openFilter === "guests"
                        }
                        onClick={() =>
                            toggleFilter("guests")
                        }
                    />

                    {openFilter === "guests" && (
                        <Dropdown
                            options={guestOptions}
                            value={guests}
                            onChange={(value) =>
                                handleFilterChange(
                                    "guests",
                                    value
                                )
                            }
                        />
                    )}
                </div>

                {/* قیمت */}

                <div className="relative w-[135px] shrink-0">
                    <FilterButton
                        title="قیمت"
                        value={price}
                        icon={
                            <WalletCards size={16} />
                        }
                        isOpen={
                            openFilter === "price"
                        }
                        onClick={() =>
                            toggleFilter("price")
                        }
                    />

                    {openFilter === "price" && (
                        <Dropdown
                            options={priceOptions}
                            value={price}
                            onChange={(value) =>
                                handleFilterChange(
                                    "price",
                                    value
                                )
                            }
                        />
                    )}
                </div>


                <div
                    className="
                        relative
                        mr-auto
                        w-[150px]
                        shrink-0
                    "
                >
                    <FilterButton
                        title="مرتب‌سازی"
                        value={sortOptions.find((item) => item.value === sort)?.label ?? "جدیدترین"}
                        icon={<SlidersHorizontal size={16} />}
                        isOpen={openFilter === "sort"}
                        onClick={() => toggleFilter("sort")}
                    />

                    {openFilter === "sort" && (
                        <Dropdown
                            options={sortOptions}
                            value={sort}
                            onChange={(value) => handleFilterChange("sort", value)}
                        />
                    )}
                </div>
            </div>
        </section>
    );
}

export default VillaFilter;