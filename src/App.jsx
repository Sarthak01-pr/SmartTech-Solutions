import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./homePage";
import QuotationPage from "./QuotationPage";
import TempQuotationPage from "./TempQuotationPage";
import AllProjectsPage from "./AllProjectsPage";
import QuotationHistoryPage from "./QuotationHistoryPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quotation/:projectId" element={<QuotationPage />} />
        <Route path="/quotation-history/:projectId" element={<QuotationHistoryPage />} />
        <Route path="/temp-quotation" element={<TempQuotationPage />} />
        <Route path="/all-projects" element={<AllProjectsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
