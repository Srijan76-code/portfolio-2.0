import React from "react";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience from "./_components/Experience";
import Projects from "./_components/Projects";
import FeaturedProjects from "./_components/FeaturedProjects";
import TechStack from "./_components/TechStack";
import RightNav from "./_components/RightNav";

const page = () => {
  return (
    <div className="bg-[#050505] min-h-screen">
      <div className="w-full">
        <div className="max-w-[1200px] mx-auto relative">
          {/* <RightNav /> */}
          <Hero />
          <Projects />
          <FeaturedProjects />
          <Experience />
          <About />
          <TechStack />
        </div>
      </div>
    </div>
  );
};

export default page;
