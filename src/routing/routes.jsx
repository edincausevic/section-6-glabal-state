import { createBrowserRouter } from "react-router-dom";

import NotFountPage from "../pages/NotFoundPage"
import Auth from "../pages/Auth";
import Quiz from "../pages/Quiz";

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
      
    ]
  },

  // APP
  {
    path: "/app",
    element: <Quiz/>,
    children: [

    ]
  },

  // PUBLIC
  //.....

  {
    path: "*",
    element: <NotFountPage/>
  }
])