import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import AudreyLavergne from "./pages/AudreyLavergne";
import FormationsEntreprises from "./pages/FormationsEntreprises";
import AteliersParticuliers from "./pages/AteliersParticuliers";
import Reiki from "./pages/Reiki";
import Coordonnees from "./pages/Coordonnees";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/audrey-lavergne" element={<AudreyLavergne />} />
          <Route path="/formations-entreprises" element={<FormationsEntreprises />} />
          <Route path="/ateliers-particuliers" element={<AteliersParticuliers />} />
          <Route path="/reiki" element={<Reiki />} />
          <Route path="/coordonnees" element={<Coordonnees />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
