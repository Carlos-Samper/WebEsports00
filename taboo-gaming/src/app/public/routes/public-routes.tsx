import type { RouteObject } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout";
import { HomePage } from "../pages/HomePage";
import { RosterPage } from "../pages/RosterPage";
import { TalentsPage } from "../pages/TalentsPage";
import { AboutPage } from "../pages/AboutPage";
import { PartnersPage } from "../pages/PartnersPage";
import { TryoutsContactPage } from "../pages/TryoutsContactPage";
import { BlogPage } from "../pages/BlogPage";
import { BlogDetailPage } from "../pages/BlogDetailPage";

export const publicRoutes: RouteObject = {
  path: "/",
  element: <PublicLayout />,
  children: [
    { index: true, element: <HomePage /> },
    { path: "roster", element: <RosterPage /> },
    { path: "talentos", element: <TalentsPage /> },
    { path: "about", element: <AboutPage /> },
    { path: "partners", element: <PartnersPage /> },
    { path: "blog", element: <BlogPage /> },
    { path: "blog/:slug", element: <BlogDetailPage /> },
    { path: "tryouts-contacto", element: <TryoutsContactPage /> },
  ],
};
