import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import DashboardRoot from "../Root/DashboardRoot";
import Dashboard from "../Pages/dashboard/dashboard";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AllBooks from "../Pages/AllBooks";
import AddBooks from "../Pages/AddBooks";
import MyBooks from "../Pages/MyBooks";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                loader: () => fetch("/items.json").then((res)=>res.json()),
                Component: Home
            },
            {
                path: "/allBooks",
                Component: AllBooks
            },
            {
                path: "/addBooks",
                Component: AddBooks
            },
            {
                path: "/myBooks",
                Component: MyBooks
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
        ]
    },
    {
        path: "/dashboard",
        element: <DashboardRoot/>,
        children: [
            {
                index: true,
                Component: Dashboard 
            },
        ]
    }
])