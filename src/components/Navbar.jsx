import React, { useState } from "react";
import { Link } from "react-scroll";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import Contact from "../models/Contact";

function Navbar() {
  const [menu, setMenu] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleChange = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  const openForm = () => {
    setShowForm(true);
    setMenu(false);
  };

  return (
    <div className="text-white">
      <div className="flex flex-row justify-between p-5 md:px-32 px-5 bg-teal-500">
        <div className="flex flex-row items-center cursor-pointer">
          <Link
            to="home"
            spy={true}
            smooth={true}
            duration={500}
            className="cursor-pointer"
          >
            <h1 className="text-2xl font-semibold">HMS</h1>
          </Link>
        </div>
        <nav className="hidden lg:flex flex-row items-center text-lg font-medium gap-8 cursor-pointer">
          <Link
            to="home"
            spy={true}
            smooth={true}
            duration={500}
            className="text-white-500 hover:text-yellow-600 transition-all"
          >
            Home
          </Link>
          <Link
            to="about"
            spy={true}
            smooth={true}
            duration={500}
            className="text-white-500 hover:text-yellow-600 transition-all"
          >
            About
          </Link>
          <Link
            to="services"
            spy={true}
            smooth={true}
            duration={500}
            className="text-white-500 hover:text-yellow-600 transition-all"
          >
            Services
          </Link>
          <Link
            to="doctors"
            spy={true}
            smooth={true}
            duration={500}
            className="text-white-500 hover:text-yellow-600 transition-all"
          >
            Doctors
          </Link>
          <Link
            to="blogs"
            spy={true}
            smooth={true}
            duration={500}
            className="text-white-500 hover:text-yellow-600 transition-all"
          >
            Blogs
          </Link>
        </nav>
        <div className="hidden lg:flex">
          <button
            className="bg-yellow-500 text-color-white px-4 py-2 rounded-md hover:text-yellow-600 transition-all cursor-pointer"
            onClick={openForm}
          >
            Contact Us
          </button>
        </div>
        {showForm && <Contact setShowForm={setShowForm} />}
        <div className="lg:hidden flex items-center">
          {menu ? (
            <AiOutlineClose size={28} onClick={handleChange} />
          ) : (
            <AiOutlineMenu size={28} onClick={handleChange} />
          )}
        </div>
      </div>
      <div
        className={`${
          menu ? "translate-x-0" : "-translate-x-full"
        } lg:hidden flex flex-col absolute bg-teal-500 text-white left-0 top-16 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-full h-fit transition-transform duration-300 z-50`}
      >
        <Link
          to="home"
          spy={true}
          smooth={true}
          duration={500}
          className="text-white-500 hover:text-yellow-600 transition-all cursor-pointer"
          onClick={closeMenu}
        >
          Home
        </Link>
        <Link
          to="about"
          spy={true}
          smooth={true}
          duration={500}
          className="text-white-500 hover:text-yellow-600 transition-all cursor-pointer"
          onClick={closeMenu}
        >
          About
        </Link>
        <Link
          to="services"
          spy={true}
          smooth={true}
          duration={500}
          className="text-white-500 hover:text-yellow-600 transition-all cursor-pointer"
          onClick={closeMenu}
        >
          Services
        </Link>
        <Link
          to="doctors"
          spy={true}
          smooth={true}
          duration={500}
          className="text-white-500 hover:text-yellow-600 transition-all cursor-pointer"
          onClick={closeMenu}
        >
          Doctors
        </Link>
        <Link
          to="blogs"
          spy={true}
          smooth={true}
          duration={500}
          className="text-white-500 hover:text-yellow-600 transition-all cursor-pointer"
          onClick={closeMenu}
        >
          Blogs
        </Link>
        <div className="lg:hidden">
          <button
            className="bg-yellow-500 text-color-white px-4 py-2 rounded-md hover:text-yellow-600 transition-all cursor-pointer"
            onClick={openForm}
          >
            Appointment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
