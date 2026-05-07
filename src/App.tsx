import React from "react";
import ReactDOM from 'react-dom/client';

import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

import UsersPage from "@/pages/Users";
import AdminsPage from "@/pages/Admins";
import SuperAdmins from "@/pages/SuperAdmins";

const App = () => {
  return (
    <React.StrictMode>
      <BrowserRouter>

        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/users">Users</Link>
            </li>
            <li>
              <Link to="/admins">Admins</Link>
            </li>
            <li>
              <Link to="/super-admins">Super Admins</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<h1>Hello, World!</h1>} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/admins" element={<AdminsPage />} />
          <Route path="/super-admins" element={<SuperAdmins />} />
        </Routes>

      </BrowserRouter>
    </React.StrictMode>
  );
};

ReactDOM.createRoot(document.getElementById("app")!).render(<App />);
