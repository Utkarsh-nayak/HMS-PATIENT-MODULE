import React from "react";
// import { Button } from "react-scroll";
import  {Button } from "../layouts/Button"
import ServicesCard from "../layouts/ServicesCard";
import { RiMicroscopeLine } from "react-icons/ri";
import { MdHealthAndSafety } from "react-icons/md";
import { FaHeartbeat } from "react-icons/fa";

const Services = () => {
  const icon1 = (
    <RiMicroscopeLine
      size={35}
      className="bg-teal-500	background-color: rgb(20 184 166)"
    />
  );
  const icon2 = (
    <MdHealthAndSafety
      size={35}
      className="bg-teal-500	background-color: rgb(20 184 166)"
    />
  );
  const icon3 = (
    <FaHeartbeat
      size={35}
      className="bg-teal-500	background-color: rgb(20 184 166)"
    />
  );
  return (
    <div className="min-h-screen flex flex-col justify-center lg:px-32 px-5 pt-24 lg:pt-16">
      <div className="flex flex-col item-center lg:flex-row justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-center lg:text-start">Our Services</h1>
          <p className="mt-2 text-center lg:text-start">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus,
            impedit! Accusamus quisquam molestias, fugit cum explicabo adipisci
            iure nam veritatis voluptas perferendis excepturi minus repudiandae
            facilis quis dolore facere magni.
          </p>
        </div>
        <div className="mt-4 lg:mt-0">
          <Button title="See Services" />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap 8">
        <ServicesCard icon={icon1} title="Lab Test" />
        <ServicesCard icon={icon2} title="Health Check" />
        <ServicesCard icon={icon3} title="Heart Health" />
      </div>
    </div>
  );
};

export default Services;
