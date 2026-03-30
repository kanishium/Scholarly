import { ArrowRight, ChevronRight, ChevronsRight, SquareArrowRightEnter } from "lucide-react";
import React from "react";
import bgImage from "../../assets/Grid_image.png";
import smallCardImage1 from "../../assets/small_card_image.png";
import smallCardImage2 from "../../assets/small_card_img.png";

const Grid = () => {
  const smallCardImages = [
    {
      CourseName: "Dual MBA",
      content:
        "Elevate your leadership with specialized MBA programs from India's top-tier institutions.",
      bgimg: smallCardImage1,
      icon : ChevronsRight
    },
    {
      CourseName: "MCA",
      content: "Master Computer Applications with industry focus.",
      bgimg: smallCardImage2,
      icon : SquareArrowRightEnter
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 grid-rows-4   min-h-[90vh] mt-10 p-10">
      {/* Left Big Card */}
      <div
        className="col-span-1 p-7 relative row-span-4 bg-center bg-cover bg-green-600  bg-no-repeat rounded-xl transition-all duration-400 hover:-translate-y-2 hover:shadow-xl hover:brightness-80"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="flex mt-[37%] text-sm relative z-10 gap-1 items-center text-[#006948] w-fit px-3  rounded-full bg-[#e6f1eb]">
          <p className="uppercase tracking-wide font-semibold">professional</p>
        </div>
        <div className="absolute inset-0 rounded-xl bg-[#006948]/60"></div>
        <p className="relative z-10 text-5xl mt-2 font-semibold text-white">
          Master of Business Administration
        </p>

        <p className="relative z-10 text-l text-white mt-4">
          Elevate your leadership with specialized MBA programs from India's
          top-tier institutions.
        </p>

        <div className="relative z-10 mt-4 bg-[#006948] flex gap-1 px-6 py-3 rounded-xl w-fit text-white font-semibold hover:cursor-pointer ">
          Find My University <ArrowRight />
        </div>
      </div>

      {/* Right Top Cards */}
      <div className="col-span-1 row-span-2 w-full flex gap-2">
        {smallCardImages.map((el) => {
          const Icon=el.icon;
          return (
            <div className="relative bg-gray-300/85 overflow-hidden rounded-xl w-[50%] flex flex-col justify-between p-5">
              <div>
                <p className="text-3xl font-semibold">{el.CourseName}</p>
                <p className="text-sm mt-3">{el.content}</p>
              </div>
              <div className="">
                <Icon className="text-[#006948] w-8  " />
              </div>
              <img
                className="absolute top-0 right-0 -z-2"
                src={el.bgimg}
                alt=""
              />
            </div>
          );
        })}
      </div>

      {/* Bottom Wide Card */}
      <div className="col-span-1 row-span-2 bg-gray-500 rounded-xl">
        Bottom Card
      </div>
    </div>
  );
};

export default Grid;
