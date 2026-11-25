
import {
    QueryClient,
    dehydrate,
    HydrationBoundary,
} from "@tanstack/react-query";

import VillaContent from "@/components/modules/villa/VillaContent/VillaContent";
import Container from "@/components/modules/layout/container/Container";
import Villa from "@/models/Villa";
import connectToDB from "@/config/db";
import { villaKeys } from "@/lib/query-keys";
import type { VillaType } from "@/types/Villa";

async function Page() {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: villaKeys.list(),

        queryFn: async () => {
            await connectToDB();

            const data = await Villa.find().lean();

            return JSON.parse(JSON.stringify(data)) as VillaType[];
        },
    });

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <Container className="my-10">
                <VillaContent />
            </Container>
        </HydrationBoundary>
    );
}

export default Page;
