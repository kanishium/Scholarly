import React from "react";
import { ArrowRight, Zap } from "lucide-react";
import bgImage from "../../assets/Home_page.png";

const Hero = () => {
  return (
    <div className="full p-12 bg-[#F2F8F2]  max-h-screen flex justify-between">
      <div className="w-[50%] ">
        <div className="flex text-sm gap-1 items-center text-[#006948] w-fit px-3  rounded-full bg-[#DAEBE1]">
          <div className="p-1 rounded-full bg-[#006948]"></div>
          <p className="uppercase tracking-wide font-semibold">
            academic excellence 2025
          </p>
        </div>
        <div className="mt-6">
          <p className="text-[#171D19] w-[90%] font-semibold text-7xl/16">
            Compare & Select From{" "}
            <span className="text-[#006948]">top 100+ </span>Online Universities
          </p>
          <p className="mt-6 text-[#536176] w-[75%] text-l text-base/6 font-semibold">
            Navigate your academic future with precision. We curate, you choose.
            Access unbiased comparisons and expert guidance for India's premier
            online degrees.
          </p>
        </div>
        <div className="flex gap-4 mt-6">
          <div className="bg-[#006948] flex gap-1 px-6 py-3 rounded-xl w-fit text-white font-semibold hover:cursor-pointer ">
            Find My University <ArrowRight />
          </div>
          <div className=" flex gap-1 px-6 py-3 rounded-xl w-fit text-[#006948] border-2 font-semibold hover:cursor-pointer">
            Speak to expert
          </div>
        </div>
      </div>
      <div className=" relative   bg-no-repeat rounded-2xl w-[40%] " style={{ backgroundImage: `url(${bgImage})` }} >
         {/* Popup  */}
        <div className="bg-white absolute -bottom-4 -left-4  p-4 rounded-xl shadow-md w-60">
          <div className="flex items-center gap-2 mb-3">
            {/* Avatars */}
            <div className="flex items-center justify-center -space-x-3">
              <span className=" bg-gray-200 p-4 border-white border rounded-full"></span>
              <span className="bg-gray-300 p-4 border-white border rounded-full"></span>
              <span className="bg-gray-400 p-4 border-white border rounded-full"></span>
              <span className=" bg-green-600 text-white text-xs px-2 py-2 rounded-full">
                +2k
              </span>
            </div>
          </div>

          {/* Text */}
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
