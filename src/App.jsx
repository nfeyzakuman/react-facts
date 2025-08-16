// import reactDom from "react-dom/client"
import { createRoot } from "react-dom/client";
// import { Fragment } from "react"
import Header from './components/Header.jsx'
import MainContent from './components/MainContent.jsx'

import "./App.css";

const root = createRoot(document.querySelector("#root"));

function App() {
  return (
    <>
    <Header></Header>
    <MainContent></MainContent>
    </>
  );
}

export default App;
