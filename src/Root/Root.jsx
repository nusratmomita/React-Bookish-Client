import { Outlet, useNavigation } from "react-router"
import Footer from "../Components/Footer"
import Header from "../Components/Header"

const Root = () => {
    const navigation = useNavigation();


    return (
        <div>
            <Header/>
            {
                navigation.state === "loading" && (
                    <div className="text-center py-4">
                        <p>Loading...</p>
                    </div>
                )
            }
            <div className="min-h-screen">
                <Outlet/>
            </div>
            <Footer/>
        </div>
    )
}

export default Root;