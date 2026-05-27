import { NavLink } from "react-router-dom";

function Navbar() {

  return (

    <nav style={styles.navbar}>

      <NavLink
        to="/"
        style={({ isActive }) => ({
          ...styles.link,
          color: isActive ? "#ffd700" : "white",
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        style={({ isActive }) => ({
          ...styles.link,
          color: isActive ? "#ffd700" : "white",
        })}
      >
        About
      </NavLink>

      <NavLink
        to="/services"
        style={({ isActive }) => ({
          ...styles.link,
          color: isActive ? "#ffd700" : "white",
        })}
      >
        Services
      </NavLink>

      <NavLink
        to="/contact"
        style={({ isActive }) => ({
          ...styles.link,
          color: isActive ? "#ffd700" : "white",
        })}
      >
        Contact
      </NavLink>

      <NavLink
        to="/profile"
        style={({ isActive }) => ({
          ...styles.link,
          color: isActive ? "#ffd700" : "white",
        })}
      >
        Profile
      </NavLink>

    </nav>
  );
}

const styles = {

  navbar: {
  background:
    "linear-gradient(135deg,#667eea,#764ba2)",
    padding: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  link: {
  textDecoration: "none",
  fontSize: "20px",
  fontWeight: "bold",
  transition: "0.3s",
},

};

export default Navbar;