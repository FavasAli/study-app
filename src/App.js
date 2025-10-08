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
import FetchData from "./programs/FetchData";
import StateProblem from "./programs/StateProblem";
import JsComplex from "./js/JsComplex";
import JsString from "./js/JsString";
import Debounce from "./js/Debounce";
import ToggleTheme from "./js/ToggleTheme";
import AccordionMain from "./js/AccordionMain";
import Timer from "./js/Timer";
import Pagination from "./js/Pagination";
import ChildParentConnection from "./js/ChildParentConnection";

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
            <li className="nav-item">
              <Link to="/fetch-data" className="nav-link">
              Fetch Data
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/state-problem" className="nav-link">
              State Problem
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/js-complex" className="nav-link">
              Js Complex
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/js-string" className="nav-link">
              Js String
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
            <Route path="/fetch-data" element={<FetchData />} />
            <Route path="/state-problem" element={<StateProblem />} />
            <Route path="/js-complex" element={<JsComplex />} />
            <Route path="/js-string" element={<JsString />} />
            <Route path="/debounce" element={<Debounce />} />
            <Route path="/toggle" element={<ToggleTheme />} />
            <Route path="/accordian" element={<AccordionMain />} />
            <Route path="/timer" element={<Timer />} />
            <Route path="/pagination" element={<Pagination />} />
            <Route path="/child-parent-connection" element={<ChildParentConnection />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
