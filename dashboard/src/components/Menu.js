
import React, { useState, useEffect } from "react";
import api from "../api";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const [user, setUser] = useState(null);

  // Fetch logged-in user's details
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile");
        setUser(response.data.user);
      } catch (error) {
        console.log("Error fetching profile:", error);
      }
    };

    fetchProfile();
  }, []);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  // Generate initials from full name
  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

const handleLogout = async () => {
    try {
        await api.post("/logout");
        window.location.replace("https://tradexa-frontend-vcx4.onrender.com/login");
    } catch (error) {
        alert("Logout failed. Please try again.");
    }
};

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} alt="Tradexa" />

      <div className="menus">
        <ul>
          {[
            { name: "Dashboard", path: "/", index: 0 },
            { name: "Orders", path: "/orders", index: 1 },
            { name: "Holdings", path: "/holdings", index: 2 },
            { name: "Positions", path: "/positions", index: 3 },
            { name: "Funds", path: "/funds", index: 4 },
            { name: "Apps", path: "/apps", index: 5 },
          ].map((item) => (
            <li key={item.index}>
              <Link
                style={{ textDecoration: "none" }}
                to={item.path}
                onClick={() => handleMenuClick(item.index)}
              >
                <p
                  className={
                    selectedMenu === item.index
                      ? activeMenuClass
                      : menuClass
                  }
                >
                  {item.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">
            {getInitials(user?.fullName)}
          </div>

          <p className="username">
            {user ? user.fullName : "Loading..."}
          </p>
        </div>

        {isProfileDropdownOpen && (
          <div
            style={{
              padding: "10px",
              textAlign: "center",
              border: "1px solid #ddd",
              borderRadius: "5px",
              marginTop: "8px",
              backgroundColor: "#fff",
            }}
          >
            {user && (
              <p style={{ fontSize: "13px", color: "#666" }}>
                {user.email}
              </p>
            )}

            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#ff4d4f",
                color: "white",
                border: "none",
                padding: "8px 20px",
                borderRadius: "5px",
                cursor: "pointer",
                width: "100%",
                fontWeight: "500",
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
