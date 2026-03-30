import { Outlet } from "react-router"
import Footer from "../Components/Footer"
import Header from "../Components/Header"

const Root = () => {
    return (
        <div>
            <Header></Header>
            <div className="min-h-screen">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    )
}

export default Root;