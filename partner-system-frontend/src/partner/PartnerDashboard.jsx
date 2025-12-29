import Navbar from "../components/Navbar";
import Sellers from "./Sellers";

export default function PartnerDashboard() {
  return (
    <>
      <div className="container">
        <Navbar />
        <h1>Partner Dashboard</h1>
        <Sellers />
      </div>
    </>
  );
}