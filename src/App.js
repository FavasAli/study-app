import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import InterviewDivExchange from "./interview-div-exchange";
import JsPractise from "./js-practise";
import JsQuestions from "./js-questions";
import CounterIncreamnet from "./programs/counter-increament";
import LoginCheck from "./programs/LoginCheck";
import ValidationCheck from "./programs/validationCheck";
import IndexRemove from "./programs/index-remove";
import TodoApp from "./programs/TodoApp";
import SearchProduct from "./programs/SearchProduct";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="sidebar">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/interview-div-exchange" className="nav-link">
                Interview Div Exchange
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/js-practise" className="nav-link">
                JS Practise
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/js-questions" className="nav-link">
                JS Questions
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/counter" className="nav-link">
                Increament Counter
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/login-user" className="nav-link">
                login check
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/validation-check" className="nav-link">
                validation check
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/index-remove" className="nav-link">
                index remove
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/todo-app" className="nav-link">
                Todo App
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/search-product" className="nav-link">
               Search Product
              </Link>
            </li>
          </ul>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<h1>Welcome to the Study App</h1>} />
            <Route
              path="/interview-div-exchange"
              element={<InterviewDivExchange />}
            />
            <Route path="/js-practise" element={<JsPractise />} />
            <Route path="/js-questions" element={<JsQuestions />} />
            <Route path="/counter" element={<CounterIncreamnet />} />
            <Route path="/login-user" element={<LoginCheck />} />
            <Route path="/validation-check" element={<ValidationCheck />} />
            <Route path="/index-remove" element={<IndexRemove />} />
            <Route path="/todo-app" element={<TodoApp />} />
            <Route path="/search-product" element={<SearchProduct />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
