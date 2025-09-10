import { useNavigate } from "react-router-dom";
import Layout from "./Layout";

function HomePage() {
  const navigate = useNavigate();

  return (
    <Layout>
      <h2>Welcome to SmartTech Solutions</h2>
      <p>Select an option from the left sidebar to continue.</p>
    </Layout>
  );
}

export default HomePage;
