import type { RouteObject } from "react-router-dom";
import { PrivateLayout } from "../layouts/PrivateLayout";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

export const privateRoutes: RouteObject[] = [
  { path: "/login", element: <LoginPage /> },
  {
    path: "/player",
    element: <PrivateLayout />,
    children: [{ index: true, element: <DashboardPage /> }],
  },
];
