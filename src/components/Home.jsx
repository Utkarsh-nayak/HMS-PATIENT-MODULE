import React from 'react';
import Button from "../layouts/Button";

const Home = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center lg:px-32 px-5 text-white bg-[url('assets/image.png')] bg-no-repeat bg-cover opacity-90">
      {/* Black overlay */}
      <div className="absolute inset-0 bg-black opacity-40 z-0"></div>
      
      <div className="relative z-10 w-full lg:w-4/5 space-y-5 wt-10">
        <h1 className="text-5xl font-bold leading-tight text-gray">
          Empowering Health Choices from a Vibrant Life Your Trusted..
        </h1>
        <p className="text-gray font-bold">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Harum blanditiis quo non hic id, itaque beatae recusandae facilis maxime incidunt, rerum, eum repudiandae in cupiditate dignissimos architecto excepturi aperiam magnam!
        </p>
        <Button title="See Services" />
      </div>
    </div>
  );
};

export default Home;
