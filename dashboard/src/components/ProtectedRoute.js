
import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import api from "../api";

function ProtectedRoute({ children }) {

    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        api.get("/profile")
            .then(() => {
                setIsAuthenticated(true);
            })
            .catch(() => {
                window.location.replace("https://tradexa-frontend-vcx4.onrender.com/login");
            });
    }, []);

    // Wait until backend verifies the user
    if (isAuthenticated === null) {
        return <h2>Checking authentication...</h2>;
    }

    // Redirect if user is not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
