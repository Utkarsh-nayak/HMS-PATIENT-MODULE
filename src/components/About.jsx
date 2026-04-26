import React from "react";
import image from '../assets/about.webp'

const About = () => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-between items-center lg:px-32 px-5 pt-24 lg:pt-16 gap-5">
      <div className=" w-full lg:w-3/4 space-y-4">
        <h1 className="text-4xl font-semibold text-center lg:text-start">About Us</h1>
        <p className="text-justify lg:text-start">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione
          aperiam quam impedit eius, similique consectetur tempora in ab
          corporis at, harum fuga laborum nihil, maiores dolorem debitis
          mollitia. Natus, qui.
        </p>
        <p className="text-justify lg:text-start">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Soluta quis
          quidem voluptatum ipsam nisi doloribus nihil repellat, odio natus
          beatae non impedit aperiam veniam. Qui saepe doloribus dolore eligendi
          odit.
        </p>
        <p className="text-justify lg:text-start">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
          nulla similique totam, placeat mollitia quisquam nihil. Perspiciatis
          quis quam vitae accusamus. Nisi delectus eligendi commodi sequi
          consequuntur cum nemo quos.
        </p>
      </div>
      <div className="w-full lg:w-3/4">
        <img src={image} alt="About Us" className="rounded-lg"/>

      </div>
    </div>
  );
};

export default About;
