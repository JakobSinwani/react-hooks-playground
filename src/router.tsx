import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { UseStateDemo } from "./demos/UseStateDemo";
import { UseEffectDemo } from "./demos/UseEffectDemo";
import { UseContextDemo } from "./demos/UseContextDemo";
import { UseMemoCallbackDemo } from "./demos/UseMemoDemo";
import { CustomHooksDemo } from "./demos/CustomHooksDemo";
import { ReactQueryDemo } from "./demos/ReactQueryDemo";
import { ReactHookFormDemo } from "./demos/ReactHookFormDemo";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/use-state" replace /> },
      { path: "use-state",    element: <UseStateDemo /> },
      { path: "use-effect",   element: <UseEffectDemo /> },
      { path: "use-context",  element: <UseContextDemo /> },
      { path: "use-memo",     element: <UseMemoCallbackDemo /> },
      { path: "custom-hooks", element: <CustomHooksDemo /> },
      { path: "react-query",  element: <ReactQueryDemo /> },
      { path: "hook-form",    element: <ReactHookFormDemo /> },
    ],
  },
]);
