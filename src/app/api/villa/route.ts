
import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import connectToDB from "@/config/db";
import Villa from "@/models/Villa";
import Province from "@/models/Province";

export async function GET(req: NextRequest) {
    try {
        await connectToDB();

        const searchParams = req.nextUrl.searchParams;

        const provinceSlug = searchParams
            .get("province")
            ?.trim()
            .toLowerCase();

        const type = searchParams.get("type");

        const minCapacityParam = searchParams.get("minCapacity");
        const maxCapacityParam = searchParams.get("maxCapacity");

        const minPriceParam = searchParams.get("minPrice");
        const maxPriceParam = searchParams.get("maxPrice");

        const sort = searchParams.get("sort") || "newest";

        const minCapacity = minCapacityParam !== null
            ? Number(minCapacityParam)
            : undefined;

        const maxCapacity = maxCapacityParam !== null
            ? Number(maxCapacityParam)
            : undefined;

        const minPrice = minPriceParam !== null
            ? Number(minPriceParam)
            : undefined;

        const maxPrice = maxPriceParam !== null
            ? Number(maxPriceParam)
            : undefined;

        if (
            (minCapacity !== undefined &&
                (!Number.isSafeInteger(minCapacity) || minCapacity < 1)) ||
            (maxCapacity !== undefined &&
                (!Number.isSafeInteger(maxCapacity) || maxCapacity < 1)) ||
            (minCapacity !== undefined &&
                maxCapacity !== undefined &&
                minCapacity > maxCapacity) ||
            (minPrice !== undefined &&
                (!Number.isSafeInteger(minPrice) || minPrice < 0)) ||
            (maxPrice !== undefined &&
                (!Number.isSafeInteger(maxPrice) || maxPrice < 0)) ||
            (minPrice !== undefined &&
                maxPrice !== undefined &&
                minPrice >= maxPrice)
        ) {
            return NextResponse.json(
                { message: "محدوده فیلترها نامعتبر است" },
                { status: 400 }
            );
        }

        const sortOptions = {
            newest: { createdAt: -1, _id: -1 },
            price_asc: { pricePerNight: 1, _id: -1 },
            price_desc: { pricePerNight: -1, _id: -1 },
            rating_desc: { rating: -1, _id: -1 },
        } as const;

        if (!Object.hasOwn(sortOptions, sort)) {
            return NextResponse.json(
                { message: "نوع مرتب‌سازی نامعتبر است" },
                { status: 400 }
            );
        }

        const filters: {
            province?: Types.ObjectId;
            type?: string;
            capacity?: {
                $gte?: number;
                $lte?: number;
            };
            pricePerNight?: {
                $gte?: number;
                $lt?: number;
            };
        } = {};

        if (provinceSlug) {
            const province = await Province.findOne({
                slug: provinceSlug,
            })
                .select("_id")
                .lean();

            if (!province) {
                return NextResponse.json(
                    { villas: [] },
                    { status: 200 }
                );
            }

            filters.province = province._id;
        }

        if (type) {
            filters.type = type;
        }

        if (minCapacity !== undefined || maxCapacity !== undefined) {
            filters.capacity = {};

            if (minCapacity !== undefined) {
                filters.capacity.$gte = minCapacity;
            }

            if (maxCapacity !== undefined) {
                filters.capacity.$lte = maxCapacity;
            }
        }

        if (minPrice !== undefined || maxPrice !== undefined) {
            filters.pricePerNight = {};

            if (minPrice !== undefined) {
                filters.pricePerNight.$gte = minPrice;
            }

            if (maxPrice !== undefined) {
                filters.pricePerNight.$lt = maxPrice;
            }
        }

        const villas = await Villa.find(filters)
            .sort(sortOptions[sort as keyof typeof sortOptions])
            .lean();

        return NextResponse.json(
            { villas },
            { status: 200 }
        );
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message: "خطای ناشناخته سمت سرور رخ داده است، دوباره تلاش کنید",
            },
            { status: 500 }
        );
    }
}
