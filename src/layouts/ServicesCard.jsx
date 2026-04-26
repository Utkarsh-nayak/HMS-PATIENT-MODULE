import React from "react";

const ServicesCard = ({ icon, title }) => {
  return (
    <>    
    <div className="flex border border-black flex-wrap justify-center items-center text-center gap-5 w-full lg:w-1/3 p-5 rounded-lg cursor-pointer lg:hover:-transition duration-300 ease-in-out">
      <div className="bg-[#d5f2ec] p-3 rounded-full transition-colors duration-300 ease-in-out group-hover:bg-[#ade9dc]">
        {icon}
      </div>
      <h1 className="font-semibold text-lg">{title}</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla voluptas
        corporis magni omnis nam quas est eius vero, excepturi temporibus amet
        molestiae dolores beatae animi maxime at quos ducimus earum.
      </p>
      <h3 className="bg-teal-500	background-color: rgb(20 184 166) cursor-pointer hover:text-[#ade9dc] transition duration-300 ease-in-out">
        Learn more
      </h3>
    </div>
    </>

  );
};

export default ServicesCard;
