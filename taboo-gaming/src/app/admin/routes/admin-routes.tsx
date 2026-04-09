import type { RouteObject } from "react-router-dom";
import { AdminLayout } from "../layouts/AdminLayout";
import { AdminHomePage } from "../pages/AdminHomePage";

export const adminRoutes: RouteObject = {
  path: "/admin",
  element: <AdminLayout />,
  children: [{ index: true, element: <AdminHomePage /> }],
};
