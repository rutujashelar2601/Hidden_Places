import './App.css';
import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Sidebar from './Sidebar'; 
import UserDashboard from './UserDashboard';

// ADMIN
import Dashboard from './Dashboard';
import AddPlace from './AddPlace';
import ManagePlaces from './ManagePlaces';
import AdminReview from './AdminReview';

// USER
import UDash from './UDash';
import MyReviews from './MyReviews';
import UserAddPlace from './UserAddPlace';

// PUBLIC / COMMON
import FirstPage from './FirstPage';
import UserRegister from './UserRegister';
import Login from './Login';
import SearchPlace from './SearchPlace';
import Review from './Review';


function AppWrapper() {

  const location = useLocation();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    user = null;
  }

  const isAdmin = user?.role === "ADMIN";
  const isUser = user?.role === "USER";

  const hideSidebarRoutes = ["/", "/login", "/register"];
  const showSidebar = !hideSidebarRoutes.includes(location.pathname);

  return (
    <div style={{ display: "flex" }}>

      {/* 👨‍💼 ADMIN SIDEBAR */}
      {isAdmin && showSidebar && (
        <div style={styles.adminSidebar}>
          <Sidebar />
        </div>
      )}

      {/* 👤 USER SIDEBAR */}
      {isUser && showSidebar && (
        <div style={styles.userSidebar}>
          <UserDashboard />
        </div>
      )}

      {/* 📄 MAIN CONTENT */}
      <div style={styles.main}>

        <Routes>

          {/* 🌍 PUBLIC */}
          <Route path="/" element={<FirstPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<UserRegister />} />

          {/* 🔍 COMMON (USER + ADMIN ACCESS) */}
          <Route path="/search" element={<SearchPlace />} />
          <Route path="/user/search" element={<SearchPlace />} />
          <Route path="/review/:id/:name" element={<Review />} />

          {/* 👤 USER */}
          <Route path="/user/dashboard" element={<UDash />} />
          <Route path="/user/myreviews" element={<MyReviews />} />
          <Route path="/user/addplace" element={<UserAddPlace />} />

          {/* 👨‍💼 ADMIN */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add" element={<AddPlace />} />
          <Route path="/manage" element={<ManagePlaces />} />
          <Route path="/adminreview" element={<AdminReview />} />

        </Routes>

      </div>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;

// 🎨 STYLES
const styles = {

  adminSidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    width: "240px",
    height: "100vh",
    backgroundColor: "#2c3e50",
    overflowY: "auto"
  },

  userSidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    width: "220px",
    height: "100vh",
    backgroundColor: "#34495e",
    overflowY: "auto"
  },

  main: {
    marginLeft: "240px",
    width: "100%",
    padding: "20px"
  }
};