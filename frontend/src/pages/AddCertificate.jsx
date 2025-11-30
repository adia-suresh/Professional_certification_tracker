import { useState } from "react";
import api from "../api";

export default function AddCertificate() {
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("title", title);
    form.append("issuer", issuer);
    form.append("date", date);
    form.append("file", file);
    form.append("userId", localStorage.getItem("userId"));

    try {
      await api.post("/add", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Certificate Added!");
    } catch {
      alert("Upload failed");
    }
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Add Certificate</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <input
          type="text"
          placeholder="Issuer"
          onChange={(e) => setIssuer(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <input
          type="date"
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="file"
          required
          onChange={(e) => setFile(e.target.files[0])}
          style={{ marginBottom: "10px" }}
        />

        <button
          type="submit"
          style={{ width: "100%", padding: "12px", background: "blue", color: "white" }}
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
}
