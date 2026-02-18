import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./components/HomePage";
import SubjectsPage from "./components/SubjectsPage";
import SubjectDetailPage from "./components/SubjectDetailPage";
import AddSubjectPage from "./components/AddSubjectPage";
import TodayPage from "./components/TodayPage";
import SettingsPage from "./components/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "subjects", Component: SubjectsPage },
      { path: "subjects/add", Component: AddSubjectPage },
      { path: "subjects/:id", Component: SubjectDetailPage },
      { path: "today", Component: TodayPage },
      { path: "settings", Component: SettingsPage },
    ],
  },
]);