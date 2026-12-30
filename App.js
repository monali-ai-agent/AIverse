import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Quiz from "./pages/Quiz";
import AITutor from "./pages/AITutor";
import MLLab from "./pages/MLLab";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/quiz"
          element={<Quiz />}
        />

        <Route
          path="/aitutor"
          element={<AITutor />}
        />

        <Route
          path="/mllab"
          element={<MLLab />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;