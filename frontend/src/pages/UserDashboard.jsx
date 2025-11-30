import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    api.get(`/certifications/${userId}`)
      .then((res) => setCerts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ width: "700px", margin: "40px auto" }}>
      
      {/* HEADER SECTION */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Your Certificates</h2>

        <button
          onClick={() => navigate("/add-certificate")}
          style={{
            padding: "10px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          + Add Certificate
        </button>
      </div>

      {/* NO CERTIFICATES */}
      {certs.length === 0 && (
        <p style={{ marginTop: 20, fontSize: 16, color: "#666" }}>
          No certificates added yet.
        </p>
      )}

      {/* CERTIFICATE LIST */}
      {certs.map((c) => (
        <div
          key={c._id}
          style={{
            padding: 15,
            border: "1px solid #ddd",
            borderRadius: 8,
            marginBottom: 12,
            background: "#fafafa",
          }}
        >
          <h3>{c.title}</h3>
          <p><strong>Issuer:</strong> {c.issuer}</p>
          <p><strong>Date:</strong> {c.date}</p>

          <a
            href={`http://localhost:5000/uploads/${c.file}`}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            📄 View Certificate
          </a>
        </div>
      ))}
    </div>
  );
}
