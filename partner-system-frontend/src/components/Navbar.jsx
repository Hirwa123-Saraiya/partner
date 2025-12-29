import { logout } from "../auth/logout";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={styles.nav} className="navbar">
      <h3>Partner System</h3>

      <div className="role">
        <span>{user.role}</span>
        <button onClick={logout} style={styles.btn}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    background: "#222",
    color: "#fff"
  },
  btn: {
    marginLeft: "10px"
  }
};