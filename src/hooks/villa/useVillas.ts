
import { useQuery } from "@tanstack/react-query";

import { villaKeys } from "@/lib/query-keys";
import {getVillas} from "@/services/villaServices";

export const useVillas = () => {
    return useQuery({
        queryKey: villaKeys.list(),
        queryFn: getVillas,
    });
};
