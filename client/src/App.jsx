import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import "./styles/App.css";

import StartPage from "./pages/StartPage";
import GamePage from "./pages/GamePage";

function App() {
  return (
    <div className="page">
      <Header />
      <div className="content">
        <Router>
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/game" element={<GamePage />} />
          </Routes>
        </Router>
      </div>
      <Footer alignItems="flex-end" />
    </div>
  );
}

export default App;
