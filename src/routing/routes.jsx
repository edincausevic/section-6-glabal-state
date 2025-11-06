import { createBrowserRouter } from "react-router-dom";

import NotFountPage from "../pages/NotFoundPage"
import Auth from "../pages/Auth";
import Quiz from "../pages/Quiz";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "../pages/ErrorPage"
import Dashboard from "../pages/Dashboard";
import _fetch from "../services/_fetch";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <h1>Home</h1>
  },

  // AUTH
  {
    path: '/auth',
    element: <Auth/>,
    children: [
      {
        path: "login",
        element: <Login/>,
        errorElement: <ErrorPage/>
      },
      {
        path: "register",
        element: <Register/>,
        errorElement: <ErrorPage/>
      }
    ]
  },

  // APP
  {
    path: "/app",
    element: <Quiz/>,
    children: [
      {
        path: "dashboard",
        element: <Dashboard/>,
        errorElement: <ErrorPage/>
      },
    ]
  },

  // PUBLIC
  //.....

  {
    path: "*",
    element: <NotFountPage/>
  }
])