import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
  Outlet,
} from "react-router-dom";
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
  },
  // Example:
  // {
  //   path: "/about",
  //   element: <About />, 
  //  children: [
  //   {
  //      path: "contacts/:contactId",
   //     element: <Contact />,
   //   },
   // ],
  // },
]);

createRoot(document.getElementById('root')).render(

    <RouterProvider router={router} />

);