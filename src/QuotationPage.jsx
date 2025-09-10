import { useState } from "react";
import jsPDF from "jspdf";


function QuotationPage() {
  const [items, setItems] = useState([
    { name: "Arduino Uno", price: 500, quantity: 0, available: 10 },
    { name: "Raspberry Pi", price: 3500, quantity: 0, available: 5 },
    { name: "Jumper Wires", price: 150, quantity: 0, available: 50 },
    { name: "Breadboard", price: 100, quantity: 0, available: 20 },
    { name: "Sensors Kit", price: 1200, quantity: 0, available: 8 },
  ]);

  const [setupCharges, setSetupCharges] = useState(0);
  const [developmentCharges, setDevelopmentCharges] = useState(0);
  const [quotations, setQuotations] = useState([]);

  const [projectClosed, setProjectClosed] = useState(false);
  const [projectEndDate, setProjectEndDate] = useState(null);

  const handleQuantityChange = (index, value) => {
    const newItems = [...items];
    let qty = Number(value);

    if (qty > newItems[index].available + newItems[index].quantity) {
      qty = newItems[index].available + newItems[index].quantity;
    }

    newItems[index].available += newItems[index].quantity;
    newItems[index].quantity = qty;
    newItems[index].available -= qty;

    setItems(newItems);
  };

  const totalComponents = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const grandTotal =
    totalComponents + Number(setupCharges) + Number(developmentCharges);

  const saveQuotation = () => {
    const newQuotation = {
      date: new Date().toLocaleString(),
      items: items.filter((item) => item.quantity > 0),
      setupCharges,
      developmentCharges,
      totalComponents,
      grandTotal,
    };

    setQuotations([newQuotation, ...quotations]);

    setSetupCharges(0);
    setDevelopmentCharges(0);
    setItems(items.map((i) => ({ ...i, quantity: 0 })));
  };

  const downloadQuotationPDF = (quotation) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("SmartTech Solutions", 20, 20);
    doc.setFontSize(12);
    doc.text("Quotation", 20, 30);
    doc.text(`Date: ${quotation.date}`, 20, 40);

    let y = 60;
    doc.text("Components:", 20, y);
    y += 10;

    quotation.items.forEach((item) => {
      doc.text(
        `${item.name} | Qty: ${item.quantity} | Rs. ${
          item.price * item.quantity
        }`,
        20,
        y
      );
      y += 10;
    });

    y += 10;
    doc.text(`Setup Charges: Rs. ${quotation.setupCharges}`, 20, y);
    y += 10;
    doc.text(`Development Charges: Rs. ${quotation.developmentCharges}`, 20, y);

    y += 15;
    doc.setFontSize(14);
    doc.text(`Grand Total: Rs. ${quotation.grandTotal}`, 20, y);

    doc.save(`quotation_${quotation.date.replace(/[: ]/g, "_")}.pdf`);
  };

  const closeProject = () => {
    setProjectClosed(true);
    setProjectEndDate(new Date().toLocaleString());
  };

  const downloadInvoice = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("SmartTech Solutions", 20, 20);
    doc.setFontSize(14);
    doc.text("Final Invoice", 20, 30);
    doc.setFontSize(12);
    doc.text(`Project End Date: ${projectEndDate}`, 20, 40);

    let y = 60;
    doc.text("All Components Used:", 20, y);
    y += 10;

    // Merge all quotations into one component list
    const allComponents = {};
    let total = 0;

    quotations.forEach((q) => {
      q.items.forEach((item) => {
        if (!allComponents[item.name]) {
          allComponents[item.name] = { price: item.price, qty: 0 };
        }
        allComponents[item.name].qty += item.quantity;
        total += item.price * item.quantity;
      });
      total += Number(q.setupCharges) + Number(q.developmentCharges);
    });

    Object.keys(allComponents).forEach((key) => {
      const c = allComponents[key];
      doc.text(`${key} | Qty: ${c.qty} | Rs. ${c.price * c.qty}`, 20, y);
      y += 10;
    });

    y += 10;
    doc.setFontSize(14);
    doc.text(`Grand Total (All Quotations): Rs. ${total}`, 20, y);

    doc.save(`invoice_${projectEndDate.replace(/[: ]/g, "_")}.pdf`);
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px", fontFamily: "Arial" }}>
      {/* Left Section */}
      {!projectClosed && (
        <div style={{ flex: 1 }}>
          <h1>SmartTech Solutions</h1>
          <h2>Create Quotation</h2>

          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Component</th>
                <th>Price (Rs.)</th>
                <th>Available Qty</th>
                <th>Required Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td>{item.available}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(index, e.target.value)}
                    />
                  </td>
                  <td>{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Total (Components): Rs. {totalComponents}</h3>

          <div style={{ marginTop: "20px" }}>
            <label>
              Setup Charges (Rs.):{" "}
              <input
                type="number"
                value={setupCharges}
                onChange={(e) => setSetupCharges(e.target.value)}
              />
            </label>
            <br /><br />
            <label>
              Development Charges (Rs.):{" "}
              <input
                type="number"
                value={developmentCharges}
                onChange={(e) => setDevelopmentCharges(e.target.value)}
              />
            </label>
          </div>

          <h2>Grand Total: Rs. {grandTotal}</h2>
          <button onClick={saveQuotation}>Save Quotation</button>
          <br /><br />
          <button style={{ background: "red", color: "white" }} onClick={closeProject}>
            Close Project
          </button>
        </div>
      )}

      {/* Right Section */}
      <div style={{ flex: 1, overflowY: "auto", maxHeight: "90vh" }}>
        <h2 style={{ textAlign: "center" }}>Quotation History</h2>
        {projectClosed && projectEndDate && (
          <h3 style={{ color: "red", textAlign: "center" }}>
            Project Closed on: {projectEndDate}
          </h3>
        )}

        {quotations.length === 0 && <p>No quotations yet.</p>}
        {quotations.map((q, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ccc",
              marginBottom: "20px",
              padding: "15px",
              borderRadius: "10px",
              background: "#f9f9f9",
            }}
          >
            <h3>Quotation ({q.date})</h3>
            <ul>
              {q.items.map((item, idx) => (
                <li key={idx}>
                  {item.name} | Qty: {item.quantity} | Rs.{" "}
                  {item.price * item.quantity}
                </li>
              ))}
            </ul>
            <p>Setup Charges: Rs. {q.setupCharges}</p>
            <p>Development Charges: Rs. {q.developmentCharges}</p>
            <h4>Grand Total: Rs. {q.grandTotal}</h4>
            <button onClick={() => downloadQuotationPDF(q)}>Download PDF</button>
          </div>
        ))}

        {projectClosed && quotations.length > 0 && (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              style={{ background: "green", color: "white", padding: "10px" }}
              onClick={downloadInvoice}
            >
              Download Invoice
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuotationPage;
