import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Profile from "../pages/Profile";
import MainLayout from "../components/MainLayout";
import FormSubmit from "../components/FormSubmit";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    path: "/",
    children: [
      {
        element: <Home />,
        path: "/",
      },
      {
        element: <About />,
        path: "/about",
      },
      {
        element: <Contact />,
        path: "/contact",
      },
      {
        element: <Profile />,
        path: "/profile/:name?",
      },
      {
        element: <FormSubmit />,
        path: "/form",
      },
    ],
  },
]);
