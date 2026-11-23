
import { useQuery } from "@tanstack/react-query";

import { villaKeys } from "@/lib/query-keys";
import {getVilla} from "@/services/villaServices";

export const useVilla = (id: string) => {
    return useQuery({
        queryKey: villaKeys.detail(id),
        queryFn: () => getVilla(id),
        enabled: Boolean(id),
    });
};
