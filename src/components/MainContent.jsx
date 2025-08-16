// import reactDom from "react-dom/client"
import { createRoot } from "react-dom/client";
// import { Fragment } from "react"

// import "./Page.css";

const root = createRoot(document.querySelector("#root"));


function MainContent() {
  return (
    <main>
      <h1>Fun facts about React</h1>
      <ul className="facts-list">
        <li>Was first released in 2013</li>
        <li>Was originally created by Jordan Walke</li>
        <li>Has well over 200K stars on GitHub</li>
        <li>Is maintained by Meta</li>
        <li>Powers thousands of enterprise apps, including mobile appss</li>
      </ul>
    </main>
  );
}


export default MainContent;
