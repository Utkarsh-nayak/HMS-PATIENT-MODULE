import React from "react";
import Button from "../layouts/Button";
import BlogCard from "../layouts/BlogCard";
import blogimg1 from "../assets/blogs1.webp";
import blogimg2 from "../assets/theheart-healthydiet2.jpg";
import blogimg3 from "../assets/Vaccinationsimg3.jpg";
import blogimg4 from "../assets/navigatingmentalhealth4.jpg";
import blogimg5 from "../assets/theimportanceofregularexercise5.jpg";
import blogimg6 from "../assets/skinhealth6.webp";

const Blogs = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center lg:px-32 px-5 pt-24">
      <div className="flex flex-col items-center lg:flex-row justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-center lg:text-start ">
            Latest Post
          </h1>
          <p className="mt-2 text-center lg:text-start">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </p>
        </div>
        <div className="mt-4 lg:mt-0">
          <Button title="Our Articles" />
        </div>
      </div>
      <div className="my-8">
        <div className="flex flex-wrap justify-center gap-5">
          <BlogCard
            img={blogimg1}
            headlines="Unraveling the Mysteries of Sleep "
          />
          <BlogCard
            img={blogimg2}
            headlines="Unraveling the Mysteries of Sleep "
          />
          <BlogCard img={blogimg3} headlines="The Heart-Healthy Diet " />
          <BlogCard img={blogimg4} headlines="Navigating Mental Health  " />
          <BlogCard
            img={blogimg5}
            headlines="The Importance Of Regular Exercise "
          />
          <BlogCard img={blogimg6} headlines="Skin Health " />
        </div>
      </div>
    </div>
  );
};

export default Blogs;
