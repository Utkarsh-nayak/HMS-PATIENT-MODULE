import React, { useState } from "react";
import "./App.css";
import About from "./components/About";
import Blogs from "./components/Blogs";
import Doctors from "./components/Doctors";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Contact from "./models/Contact";

function App() {
  const [isContactFormVisible, setContactFormVisible] = useState(false);

  const openContactForm = () => setContactFormVisible(true);
  const closeContactForm = () => setContactFormVisible(false);

  return (
    <>
      <Navbar openContactForm={openContactForm} />

      <main>
        <div id="home">
          <Home onContactUsClick={openContactForm} />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="doctors">
          <Doctors />
        </div>
        <div id="blogs">
          <Blogs />
        </div>
      </main>

      <Footer />

      {isContactFormVisible && <Contact closeForm={closeContactForm} />}
    </>
  );
}

export default App;
