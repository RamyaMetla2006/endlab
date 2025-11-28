import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>

      {/* Styled Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
        backgroundColor: "#4A90E2",
        color: "white",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
      }}>
        
        {/* Logo */}
        <h2 style={{ margin: 0 }}>My Portal</h2>

        {/* Nav Links */}
        <div>
          <Link 
            to="/"
            style={{
              color: "white",
              marginRight: "20px",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: "500"
            }}
          >
            Home
          </Link>

          <Link 
            to="/profile"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: "500"
            }}
          >
            Profile
          </Link>
        </div>
      </nav>

      {/* Page Content */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
