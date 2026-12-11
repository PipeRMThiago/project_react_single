import { createBrowserRouter } from "react-router"
import { HomePage, Favoritos } from "./pages";


const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />,
    },
    {
        path: "/favoritos",
        element: <Favoritos />
    }
]);

export default router;