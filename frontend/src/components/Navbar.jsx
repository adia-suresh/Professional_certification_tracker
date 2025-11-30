import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2 className="logo">CertifyPro</h2>
      <div>
        <Link to="/">User Login</Link>
        <Link to="/admin">Admin Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}
