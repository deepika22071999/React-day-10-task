import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Profile from "./components/Profile.jsx";
import Services from "./components/Services.jsx";

import WebDevelopment from "./components/WebDevelopment.jsx";
import AppDevelopment from "./components/AppDevelopment.jsx";
import UiUx from "./components/UiUx.jsx";

function App() {

  return (

    <BrowserRouter>

  <div
    style={{
      minHeight: "100vh",
      background:
  "linear-gradient(135deg, #667eea, #764ba2)",
      fontFamily: "Arial",
    }}
  >

    <Navbar />

    <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/profile" element={<Profile />} />

        {/* Nested Routing */}
        <Route path="/services" element={<Services />}>

          <Route
            path="web-development"
            element={<WebDevelopment />}
          />

          <Route
            path="app-development"
            element={<AppDevelopment />}
          />

          <Route
            path="ui-ux"
            element={<UiUx />}
          />

        </Route>

      </Routes>

</div>

</BrowserRouter>
  );
}

export default App;