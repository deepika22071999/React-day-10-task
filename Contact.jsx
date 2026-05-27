function Contact() {
  return (
    <div style={styles.page}>
      <h1>Contact Page</h1>
      <p>Email: support@example.com</p>
    </div>
  );
}

const styles = {
  page: {
  padding: "60px",
  textAlign: "center",
  backgroundColor: "white",
  width: "70%",
  margin: "50px auto",
  borderRadius: "20px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
},
};

export default Contact;