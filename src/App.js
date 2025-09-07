import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import InterviewDivExchange from "./interview-div-exchange";
import JsPractise from "./js-practise";
import JsQuestions from "./js-questions";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="sidebar">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/interview-div-exchange" className="nav-link">Interview Div Exchange</Link>
            </li>
            <li className="nav-item">
              <Link to="/js-practise" className="nav-link">JS Practise</Link>
            </li>
            <li className="nav-item">
              <Link to="/js-questions" className="nav-link">JS Questions</Link>
            </li>
          </ul>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<h1>Welcome to the Study App</h1>} />
            <Route path="/interview-div-exchange" element={<InterviewDivExchange />} />
            <Route path="/js-practise" element={<JsPractise />} />
            <Route path="/js-questions" element={<JsQuestions />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;