import Navbar from "../components/Navbar";
import Partners from "./Partners";

export default function AdminDashboard() {
  return (
    <>
      <div className="container">
        <Navbar />
        <h1>Admin Dashboard</h1>
        <Partners />
      </div >
    </>
  );
}