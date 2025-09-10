import { useParams } from "react-router-dom";

function QuotationHistoryPage() {
  const { projectId } = useParams();

  // later this will load actual quotation history from backend/localstorage
  const mockHistory = [
    { date: "2025-09-01", components: ["Sensor A x2", "Motor B x1"], total: 2500 },
    { date: "2025-09-05", components: ["Battery C x3"], total: 1800 }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quotation History (Project ID: {projectId})</h2>

      {mockHistory.map((q, idx) => (
        <div key={idx} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <p><b>Date:</b> {q.date}</p>
          <p><b>Components:</b> {q.components.join(", ")}</p>
          <p><b>Total:</b> ₹{q.total}</p>
        </div>
      ))}

      <button>Download Invoice</button>
    </div>
  );
}

export default QuotationHistoryPage;
