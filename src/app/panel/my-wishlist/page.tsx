import Favorite from "@/models/Favorite";
import "@/models/Villa";
import {WishlistItem} from "@/types/WishList";
import WishlistContent from "@/components/modules/villa/WishlistContent";
import {getCurrentUser} from "@/utility/getCurrentUser";
import {redirect} from "next/navigation";

async function FavoriteVillasPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className={"mx-auto w-[95%]"}>


            <div className="my-5">
                <h1 className="text-2xl font-bold text-[var(--text-primary)]">
                    علاقه مندی های من
                </h1>

                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    تمامی ویلای های مورد علاقه خود را در این قسمت مشاهده کنید.
                </p>
            </div>
            {/*villa Cards*/}
            <WishlistContent/>
        </div>
    );
}

export default FavoriteVillasPage;
