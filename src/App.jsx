import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./assets/styles/main.css";
import AboutPage from "./components/AboutPage";
import AdmissionsPage from "./components/AdmissionsPage";
import CampusLifePage from "./components/CampusLifePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admission" element={<AdmissionsPage />} />
        <Route path="/campus-life" element={<CampusLifePage />} />
      </Routes>
    </Router>
  );
}

export default App;
