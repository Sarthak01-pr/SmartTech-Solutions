import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Layout from "./Layout";

function AllProjectsPage() {
  const navigate = useNavigate();

  const [projects] = useState({
    current: [
      { id: "p1", name: "College Management System", lead: "9876543210" },
      { id: "p2", name: "E-Commerce App", lead: "9123456780" }
    ],
    closed: [
      { id: "p3", name: "Library Automation", lead: "9000000001" }
    ]
  });

  return (
    <Layout>
      <h2>All Projects</h2>

      <h3>Current Projects</h3>
      <ul>
        {projects.current.map((proj) => (
          <li key={proj.id}>
            <button onClick={() => navigate(`/quotation/${proj.id}`)}>
              {proj.name} (Lead: {proj.lead})
            </button>
          </li>
        ))}
      </ul>

      <h3>Closed Projects</h3>
      <ul>
        {projects.closed.map((proj) => (
          <li key={proj.id}>
            <button onClick={() => navigate(`/quotation-history/${proj.id}`)}>
              {proj.name} (Lead: {proj.lead})
            </button>
          </li>
        ))}
      </ul>
    </Layout>
  );
}

export default AllProjectsPage;
