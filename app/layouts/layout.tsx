import { Outlet } from "react-router";
import Footer from "~/components/shared/footer";
import Navber from "~/components/shared/navber";

export default function Layouts() {
    return (
        <div>

            <Navber />
            <Outlet />
            <Footer />


        </div>


    )


}