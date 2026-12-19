import Layout from "./Layout.tsx";
import StandaloneLayout from "./StandaloneLayout.tsx";
import { createBrowserRouter } from "react-router-dom";
import HomePage from "../page/HomePage.tsx";
import PlaylistDetailPage from "../page/PlaylistDetailPage.tsx";
import NotFound from "../page/NotFound.tsx";
import CommunityHome from "../page/CommunityHome.tsx";
import RequireAuth from "../shared/components/RequireAuth.tsx";
import SectionPage from "../features/home/pages/SectionPage/SectionPage.tsx";
import LoginPage from "../features/auth/pages/LoginPage.tsx";
import ProfilePage from "../page/ProfilePage.tsx";
import SignupPage from "../features/auth/pages/SignupPage.tsx";
import SearchPage from "../page/SearchPage.tsx";
import DailyTrackPage from "../page/DailyTrackPage.tsx";
import DailyTrackHistoryPage from "../page/DailyTrackHistoryPage.tsx";
import ProfileSectionPage from "../features/profile/pages/ProfileSectionPage.tsx";
import BalanceGamePage from "../page/BalanceGamePage.tsx";
import BalanceGameResultPage from "../features/profile/pages/BalanceGameResultPage.tsx";

export const router = createBrowserRouter([
  {
    element: <StandaloneLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignupPage />,
      },
      {
        path: "/me/taste-profile/",
        element: <RequireAuth />,
        children: [
          {
            path: ":id",
            element: <BalanceGamePage />,
          },
          {
            path: "result",
            element: <BalanceGameResultPage />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },

  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "section/:id",
        element: <SectionPage />,
      },
      {
        element: <RequireAuth />,
        children: [
          {
            path: "detail/:source/:id",
            element: <PlaylistDetailPage />,
          },
          {
            path: "community",
            element: <CommunityHome />,
          },
          {
            path: "profile",
            element: <ProfilePage />,
          },
          {
            path: "me/:id",
            element: <ProfileSectionPage />,
          },
          {
            path: "search/:id",
            element: <SearchPage />,
          },
          {
            path: "today",
            element: <DailyTrackPage />,
          },
          {
            path: "today/history",
            element: <DailyTrackHistoryPage />,
          },
        ],
      },
    ],
  },
]);
