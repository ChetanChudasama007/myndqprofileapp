import * as React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.tsx";
import { Dashboard } from "./components/dashboard/Dashboard";
import { LoginSuccess } from "./pages/LoginSuccess";
import { AuthProvider } from "./contexts/AuthContext";
import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/login/success", element: <LoginSuccess /> },
]);

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
  