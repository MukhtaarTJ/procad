import { createBrowserRouter } from "react-router-dom";
import Home from './Pages/Home'
import MainLayout from './Layout/MainLayout'
import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: '/services',
                element: <Services />
            },
            {
                path: '/contact',
                element: <Contact />
            }
        ]
    }
])

export default router