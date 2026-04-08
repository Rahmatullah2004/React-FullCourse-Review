import Axios from "axios";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Nav from "./pages/Nav";

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile/:name?" element={<Profile />} />
          <Route path="/" element={<h1>Not Found the page</h1>} />
        </Routes>
        <footer>it is in footer</footer>
      </BrowserRouter>
    </>
  );
}

export default App;
