import { createBrowserRouter } from "react-router";


// LAYOUT
import Layout from "./layout";
import LayoutBlank from "./layout-blank";

// PAGES
import Home from "../pages/home";
import AboutMe from "../pages/about";
import Web from "../pages/web";
import Osint from "../pages/osint";
import Components from "../pages/components";
import Tools from "../pages/tools";

// APPS
import DigitalCounter from "../components/projects/digital-counter/digital-counter";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {path: '', element: <Home /> },
            {path: 'about_me', element: <AboutMe /> },
            {path: 'web', element: <Web />},
            {path: 'osint', element: <Osint />},
            {path: 'components', element: <Components />},
            {path: 'tools', element: <Tools /> }
        ],
    },
    {
        path: "/projects",
        element: <LayoutBlank />,
        children: [
            {path: "digital-counter", element: <DigitalCounter />}
        ]
    }
]);

export default router