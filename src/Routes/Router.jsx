import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import Apps from "../Pages/Apps";
import Home from "../Pages/Home";
import ErrorPage from "../Pages/ErrorPage";
import Installation from "../Pages/Installation";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => {
          return fetch("./appData.json");
        },
      },
      {
        path: "/apps",
        element: <Apps />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },
    ],
  },
//   {
//     path: "*",
//     element: <ErrorPage />,
//   },
]);

export default router;
