import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import Apps from "../Pages/Apps";
import Home from "../Pages/Home";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";
import AppNotFound from "../Pages/ErrorPages/AppNotFound";
import ErrorPage from "../Pages/ErrorPages/ErrorPage";
import PageNotFound from "../Pages/ErrorPages/PageNotFound";
import AboutUs from "../Pages/AboutUs";
import ContactUs from "../Pages/ContactUs";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <div>Loading...</div>,
    children: [
      {
        index: true,
        element: <Home />,
        },
      {
        path: "/apps",
        element: <Apps />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },
      {
        path: "/details/:id",
        element: <AppDetails />,
        errorElement: <AppNotFound />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "*",
        element: <PageNotFound />,
      },
    ],
  },
]);

export default router;
