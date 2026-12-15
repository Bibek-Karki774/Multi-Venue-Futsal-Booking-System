import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@daypicker/react/style.css";
import './index.css'
import App from './App.jsx'
import {RouterProvider } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import router from "./router.jsx"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer position="top-right" theme="dark" />
  </StrictMode>,
)