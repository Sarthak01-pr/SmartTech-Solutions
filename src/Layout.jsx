import { Link } from "react-router-dom";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <h1>SmartTech Solutions</h1>
        <p className="tagline">We provide exactly what you want</p>
      </header>

      {/* Sidebar + Content */}
      <div className="body">
        <aside className="sidebar">
          <Link to="/">🏠 Home</Link>
          <Link to="/all-projects">📂 All Projects</Link>
          <Link to="/quotation/new">➕ New Project</Link>
          <Link to="/temp-quotation">📝 Temporary Quotation</Link>
        </aside>

        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
