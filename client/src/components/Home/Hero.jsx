import React from "react";
import { ArrowRight, Zap } from "lucide-react";
import bgImage from "../../assets/Home_page.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (<div className="full px-4 sm:px-8 md:px-12 py-8 bg-[#F2F8F2] flex flex-col md:flex-row justify-between items-center md:items-start gap-10">

  {/* LEFT */}
  <div className="w-full md:w-[50%] text-center md:text-left">

    <div className="flex text-sm gap-1 items-center text-[#006948] w-fit px-3 rounded-full bg-[#DAEBE1] mx-auto md:mx-0">
      <div className="p-1 rounded-full bg-[#006948]"></div>
      <p className="uppercase tracking-wide font-semibold">
        academic excellence 2025
      </p>
    </div>

    <div className="mt-6">
      <p className="text-[#171D19] w-full md:w-[90%] font-semibold 
        text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-tight">
        
        Compare & Select From{" "}
        <span className="text-[#006948]">top 100+ </span>Online Universities
      </p>

      <p className="mt-6 text-[#536176] w-full md:w-[75%] 
        text-sm sm:text-base font-semibold mx-auto md:mx-0">
        
        Navigate your academic future with precision. We curate, you choose.
        Access unbiased comparisons and expert guidance for India's premier
        online degrees.
      </p>
    </div>

    <div className="flex  sm:flex-row gap-4 mt-6 justify-center md:justify-start">

      <Link to={"/universities"} className="bg-[#006948] flex gap-1 px-6 py-3 rounded-xl w-fit text-white font-semibold hover:cursor-pointer">
        Find My University <ArrowRight />
      </Link>

      <Link to={"/contact"} className="flex gap-1 px-6 py-3 rounded-xl w-fit text-[#006948] border-2 font-semibold hover:cursor-pointer">
        Speak to expert
      </Link>

    </div>
  </div>

  {/* RIGHT */}
  <div 
  className="relative bg-no-repeat rounded-2xl w-full md:w-[40%] 
  h-[250px] sm:h-[350px] md:min-h-[400px] bg-cover"
  style={{ backgroundImage: `url(${bgImage})` }}
>
    
    {/* Popup */}
    <div className="bg-white absolute -bottom-4 -left-2 sm:-left-4 p-4 rounded-xl shadow-md w-52 sm:w-60">
      
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center justify-center -space-x-3">
          <span className="bg-gray-200 p-4 border-white border rounded-full"></span>
          <span className="bg-gray-300 p-4 border-white border rounded-full"></span>
          <span className="bg-gray-400 p-4 border-white border rounded-full"></span>
          <span className="bg-green-600 text-white text-xs px-2 py-2 rounded-full">
            +2k
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-700">
        Join <span className="font-semibold">50,000+</span> students who
        found their path this month.
      </p>
    </div>

  </div>
</div>
  );
};

export default Hero;
