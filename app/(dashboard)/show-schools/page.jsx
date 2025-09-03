"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await fetch("/api/schools");
      const data = await response.json();
      setSchools(data);
    } catch (error) {
      console.error("Error fetching schools:", error);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "4rem" }}>
        Schools Directory
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "2rem",
        }}
      >
        {schools.map((school) => (
          <div
            key={school.id}
            style={{
              border: "1px solid #3d3d3d",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={school.image}
              alt={school.name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "/placeholder-image.jpg";
              }}
            />
            <div style={{ padding: "1rem" }}>
              <h3 style={{ margin: "0 0 0.5rem 0" }}>{school.name}</h3>
              <p style={{ margin: "0 0 0.5rem 0", color: "#666" }}>
                {school.address}
              </p>
              <p style={{ margin: "0", color: "#666" }}>{school.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
