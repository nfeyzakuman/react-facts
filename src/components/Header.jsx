// import reactDom from "react-dom/client"
import { createRoot } from "react-dom/client";
// import { Fragment } from "react"

import "../App.css";

const root = createRoot(document.querySelector("#root"));

function Header() {

  return (
    <header>  
      <nav >
        <img src="./src/assets/react.svg" alt="React Logo" />
        <span>ReactFacts</span>
      </nav>
    </header>
  );
}

export default Header;
