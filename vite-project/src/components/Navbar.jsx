import { BsChat } from "react-icons/bs";
import profileImage from "../assets/portfolio.png";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">

      {/* LEFT SIDE (PROFILE) */}
      <div className="nav-left">
        <img
          src={profileImage}
          alt="David Murithi"
          className="profile-pic"
        />
        <h1 className="logo">DM.</h1>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">

        <div className="chat-icon">
          <BsChat />
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="theme-btn"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;