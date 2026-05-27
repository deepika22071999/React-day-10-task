function Profile() {
  return (
    <div style={styles.page}>
      <h1>Profile Page</h1>
      <p>User profile information displayed here.</p>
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

export default Profile;