import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  useLocation,
} from "react-router-dom";

import Header from "./Others/header.jsx";
import OfficialLogin from "./Official/Login.jsx";
import OfficialRegister from "./Official/Register.jsx";
import OfficialHome from "./Official/Home Page/Home.jsx";
import OfficialForm from "./Official/Form.jsx";
import OfficialForgotPassword from "./Official/ForgotPassword.jsx";
import Captcha from "./Official/Captcha_check.jsx";

import Admin from "./Official/Admin/Home.jsx";
import Analytics from "./Official/Analytics/Dashboard.jsx";

import Menu from "./User/Landing Page/Main.jsx";
import UserHeader from "./User/Landing Page/Header.jsx";
import Track_Complaint from "./User/Track_Complaint.jsx";
import UserFormView from "./User/FormView.jsx";
import UserFillForm from "./User/FillForm.jsx";

function HeaderWithReload() {
  const location = useLocation();
  return <Header key={location.pathname} />;
}

// OfficialLayout wraps all /Official routes
function OfficialLayout() {
  return (
    <>
      <HeaderWithReload />
      {/* <UserHeader /> */}
      <Outlet />
    </>
  );
}

// --- Router Setup ---
const router = createBrowserRouter([
  { path: "/", element: <Menu /> },
  { path: "/User/Track_Complaint", element: <><UserHeader /><Track_Complaint /></> },
  { path: "/User/FormView/:formID", element: <><UserHeader /> <UserFormView /></> },
  { path: "/User/FillForm", element: <><UserHeader /><UserFillForm /></> },
  {
    path: "/Official",
    element: <OfficialLayout />,
    children: [
      { path: "Login", element: <OfficialLogin /> },
      { path: "Register", element: <OfficialRegister /> },
      { path: "ForgotPassword", element: <OfficialForgotPassword /> },
      { path: "Home", element: <OfficialHome /> },
      { path: "Form/:formID", element: <OfficialForm /> },
      { path: "Admin", element: <Admin /> },
      { path: "Captcha", element: <Captcha /> },
    ],
  },
  { path: "/Analytics", element: <><HeaderWithReload /><Analytics /></> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;