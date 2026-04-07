import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ExamPage } from "./pages/ExamPage";
import { DVSPage } from "./pages/DVSPage";
import { FeePage } from "./pages/FeePage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/dvs" element={<DVSPage />} />
          <Route path="/fee" element={<FeePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
