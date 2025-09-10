import { useState } from "react";
import jsPDF from "jspdf";




function TempQuotationPage() {
  const [items, setItems] = useState([
    { name: "Arduino Uno", price: 500, quantity: 0 },
    { name: "Raspberry Pi", price: 3500, quantity: 0 },
    { name: "Jumper Wires", price: 150, quantity: 0 },
    { name: "Breadboard", price: 100, quantity: 0 },
    { name: "Sensors Kit", price: 1200, quantity: 0 },
  ]);

  const [setupCharges, setSetupCharges] = useState(0);
  const [developmentCharges, setDevelopmentCharges] = useState(0);

  const handleQuantityChange = (index, value) => {
    const newItems = [...items];
    newItems[index].quantity = Number(value);
    setItems(newItems);
  };

  const totalComponents = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const grandTotal =
    totalComponents + Number(setupCharges) + Number(developmentCharges);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("SmartTech Solutions", 20, 20);
    doc.setFontSize(12);
    doc.text("Temporary Quotation", 20, 30);
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 40);

    let y = 60;
    items.forEach((item) => {
      if (item.quantity > 0) {
        doc.text(
          `${item.name} | Qty: ${item.quantity} | Rs. ${
            item.price * item.quantity
          }`,
          20,
          y
        );
        y += 10;
      }
    });

    y += 10;
    doc.text(`Setup Charges: Rs. ${setupCharges}`, 20, y);
    y += 10;
    doc.text(`Development Charges: Rs. ${developmentCharges}`, 20, y);

    y += 15;
    doc.setFontSize(14);
    doc.text(`Grand Total: Rs. ${grandTotal}`, 20, y);

    doc.save("temporary_quotation.pdf");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>SmartTech Solutions</h1>
      <h2>Temporary Quotation</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Component</th>
            <th>Price (Rs.)</th>
            <th>Required Qty</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>
                <input
                  type="number"
                  min="0"
                  value={item.quantity}
                  onChange={(e) =>
                    handleQuantityChange(index, e.target.value)
                  }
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
      <button onClick={downloadPDF}>Download Quotation</button>
    </div>
  );
}

export default TempQuotationPage;
