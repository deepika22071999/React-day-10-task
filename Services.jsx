import { Link, Outlet } from "react-router-dom";

function Services() {

  return (

    <div style={styles.container}>

      <h1>Services Page</h1>

      <div style={styles.menu}>

        <Link to="web-development" style={styles.link}>
          Web Development
        </Link>

        <Link to="app-development" style={styles.link}>
          App Development
        </Link>

        <Link to="ui-ux" style={styles.link}>
          UI/UX Design
        </Link>

      </div>

      <div style={styles.content}>
        <Outlet />
      </div>

    </div>
  );
}

const styles = {

  container: {
  textAlign: "center",
  padding: "40px",
  backgroundColor: "white",
  width: "80%",
  margin: "40px auto",
  borderRadius: "20px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
},

  menu: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  link: {
    textDecoration: "none",
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
  },

  content: {
    marginTop: "30px",
  },

};

export default Services;