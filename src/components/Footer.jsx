import React from "react";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <div className="bg-teal-500 text-white rounded-t-3xl mt-8 md:mt-0">
      <div className="flex flex-col md:flex-row justify-between p-8 md:px-32 px-5">
        <div className="w-full md:w-1/4">
          <h1 className="font-semibold text-xl pb-4">HMS</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
            reprehenderit qui quia non facere est delectus iusto rem quo?
            Placeat!
          </p>
        </div>
        <div>
          <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">About Us</h1>
          <nav className="flex flex-col gap-2">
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
          </nav>
        </div>
        <div>
          <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Services</h1>
          <nav className="flex flex-col gap-2">
            <Link
              to="services"
              spy={true}
              smooth={true}
              duration={500}
              className="text-white-500 hover:text-yellow-600 transition-all"
            >
              Lab Test
            </Link>
            <Link
              to="services"
              spy={true}
              smooth={true}
              duration={500}
              className="text-white-500 hover:text-yellow-600 transition-all"
            >
              Health Check
            </Link>
            <Link
              to="services"
              spy={true}
              smooth={true}
              duration={500}
              className="text-white-500 hover:text-yellow-600 transition-all"
            >
              Heart Health
            </Link>
          </nav>
        </div>
        <div className="w-full md:w-1/4">
          <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Contact Us</h1>
          <nav className="flex flex-col gap-2">
            <Link
              to="/"
              spy={true}
              smooth={true}
              duration={500}
              className="text-white-500"
            >
              Near Ayodhya Bypass Road K-Sector Ayodhya Nagar
            </Link>
            <Link
              to="/"
              spy={true}
              smooth={true}
              duration={500}
              className="text-white-500"
            >
              utkarshnayak1714@gmail.com
            </Link>
            <Link
              to="/"
              spy={true}
              smooth={true}
              duration={500}
              className="text-white-500"
            >
              1234567890
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Footer;
