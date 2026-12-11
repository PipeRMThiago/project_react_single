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
    },
    {
        path: "/countries",
        element: <h1>paises</h1>,
    },

]);

export default router;