import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import doctorImage from "../assets/doctor3.jpg";
import doctorImage1 from "../assets/doctor1.webp";
import doctorImage2 from "../assets/doctor2.avif";
import doctorImage4 from "../assets/doctor4.jpg";
import doctorImage6 from "../assets/doctor6.avif";
import doctorImage7 from "../assets/doctor7.jpg";

const Doctors = () => {
  const data = [
    {
      img: doctorImage,
      name: "Dr. Vijay Shankar",
      specialties: "Cardiologist",
    },
    {
      img: doctorImage1,
      name: "Dr. Vijay Shankar",
      specialties: "Cardiologist",
    },
    {
      img: doctorImage2,
      name: "Dr. Vijay Shankar",
      specialties: "Cardiologist",
    },
    {
      img: doctorImage4,
      name: "Dr. Vijay Shankar",
      specialties: "Cardiologist",
    },
    {
      img: doctorImage6,
      name: "Dr. Vijay Shankar",
      specialties: "Cardiologist",
    },
    {
      img: doctorImage7,
      name: "Dr. Vijay Shankar",
      specialties: "Cardiologist",
    },
  ];

  const sliderRef = useRef(null);
  const settings = {
    accessibility: true,
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1023,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col justify-center lg:px-32 px-5 pt-16">
      <div className="flex flex-col items-center lg:flex-row justify-between mb-10 lg:mb-0">
        <div>
          <h1 className="text-4xl font-semibold text-center lg:text-start ">
            Our Doctors
          </h1>
          <p className="mt-2 text-center lg:text-start">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis
            vel voluptates ullam ut accusantium autem.
          </p>
        </div>
        <div className="flex gap-5 mt-4 lg:mt-0">
          <button
            className="bg-[#d5f2ec] text-text-backgroundColor px-4 py-2 rounded-lg active:bg-[#ade9dc]"
            onClick={() => sliderRef.current.slickPrev()}
          >
            <FaArrowLeft size={25} />
          </button>
          <button
            className="bg-[#d5f2ec] text-text-backgroundColor px-4 py-2 rounded-lg active:bg-[#ade9dc]"
            onClick={() => sliderRef.current.slickNext()}
          >
            <FaArrowRight size={25} />
          </button>
        </div>
      </div>
      <div className="mt-5 ">
        <Slider ref={sliderRef} {...settings}>
          {data.map((e, index) => (
            <div
              className="h-[350px] text-black rounded-xl shadow[rgba(0,_0,_0,_0.24)_0px_3px_8px] mb-2 cursor-pointer group flex flex-col justify-center lg:px-32 px-5 pt-24 lg:pt-16"
              key={index}
            >
              <div>
                <img
                  src={e.img}
                  alt="img"
                  className="h-56 rounded-t-xl w-full"
                />
              </div>
              <div className="flex flex-col justify-center items-center">
                <h1 className="font-semibold text-xl pt-4">{e.name}</h1>
                <h3 className="pt-2">{e.specialties}</h3>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Doctors;
