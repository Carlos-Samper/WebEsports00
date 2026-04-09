import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { publicRoutes } from "../../app/public/routes/public-routes";
import { privateRoutes } from "../../app/private/routes/private-routes";
import { adminRoutes } from "../../app/admin/routes/admin-routes";

const router = createBrowserRouter([
  publicRoutes,
  ...privateRoutes,
  adminRoutes,
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
