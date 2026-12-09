import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/LandingPage";
import { BlogPage } from "./components/BlogPage";
import { BlogPost } from "./components/BlogPost";
import AppContent from "./AppContent";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/:postId",
    Component: BlogPost,
  },
  {
    path: "/app",
    Component: AppContent,
  },
]);
