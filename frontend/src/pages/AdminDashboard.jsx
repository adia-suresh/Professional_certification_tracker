import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/admin/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ width: "700px", margin: "40px auto" }}>
      <h2>All Users</h2>

      {users.length === 0 && <p>No users found.</p>}

      {users.map((u) => (
        <div
          key={u._id}
          onClick={() => navigate(`/admin/user/${u._id}`)}
          style={{
            padding: 15,
            border: "1px solid #ccc",
            borderRadius: 8,
            marginBottom: 10,
            cursor: "pointer",
            background: "#f8f8f8",
          }}
        >
          <h3>{u.name}</h3>
          <p><b>Email:</b> {u.email}</p>
          <p><b>User ID:</b> {u._id}</p>
          <p><b>Role:</b> {u.role}</p>

          <button
            style={{
              padding: "6px 10px",
              background: "blue",
              color: "white",
              border: "none",
              marginTop: 10,
              cursor: "pointer",
              borderRadius: 5,
            }}
          >
            View Certificates →
          </button>
        </div>
      ))}
    </div>
  );
}
