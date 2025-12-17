import React, { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import Profile from "./pages/Profile";

import "./App.css";

function App() {
  // User state: username, streak, stamps, conversations, stamps collection
  const [user, setUser] = useState({
    username: "Guest",
    dayStreak: 0,
    stamps: [],
    conversationsCount: 0
  });

  // Load user data from localStorage for persistence
  useEffect(() => {
    try {
      const stored = localStorage.getItem("korean-pwa-user");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // Fail silently
    }
  }, []);

  // Save user data on change
  useEffect(() => {
    try {
      localStorage.setItem("korean-pwa-user", JSON.stringify(user));
    } catch {
      // Fail silently
    }
  }, [user]);

  // Add stamp after conversation completion
  const addStamp = useCallback(
    (stamp) => {
      setUser((prev) => {
        if (prev.stamps.find((s) => s.id === stamp.id)) {
          // Already have this stamp
          return prev;
        }
        return {
          ...prev,
          stamps: [...prev.stamps, stamp],
          conversationsCount: prev.conversationsCount + 1,
          dayStreak: prev.dayStreak + 1
        };
      });
    },
    [setUser]
  );

  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="bottom-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/map"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Map
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Profile
          </NavLink>
        </nav>
        <main className="main-content" tabIndex={-1}>
          <Routes>
            <Route
              path="/"
              element={<Home user={user} />}
            />
            <Route
              path="/map"
              element={<MapPage user={user} addStamp={addStamp} />}
            />
            <Route
              path="/profile"
              element={<Profile user={user} />}
            />
            <Route
              path="*"
              element={<Home user={user} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
