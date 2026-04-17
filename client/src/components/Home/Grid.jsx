import { ArrowRight, ChevronRight, ChevronsRight, SquareArrowRightEnter, TrendingUp } from "lucide-react";
import React from "react";
import bgImage from "../../assets/Grid_image.png";
import smallCardImage1 from "../../assets/small_card_image.png";
import smallCardImage2 from "../../assets/small_card_img.png";
import personImg from "../../assets/Personimg.png"
import { Link, useNavigate } from "react-router-dom";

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
    },{
  CourseName: "B.Tech",
  content: "Build a strong foundation in engineering with top-ranked universities and modern labs.",
  bgimg: smallCardImage2,
  icon: ChevronsRight
},
{
  CourseName: "BBA",
  content: "Kickstart your business career with practical learning and industry exposure.",
  bgimg: smallCardImage1,
  icon: SquareArrowRightEnter
},
{
  CourseName: "M.Tech",
  content: "Advance your technical expertise with specialization in emerging technologies.",
  bgimg: smallCardImage2,
  icon: ChevronsRight
},
{
  CourseName: "BCA",
  content: "Learn programming, software development, and IT fundamentals for a tech-driven career.",
  bgimg: smallCardImage1,
  icon: SquareArrowRightEnter
}
  ];
const navigate = useNavigate();

const toCourses = () => {
  navigate("/courses");
};
  return (<div
  id="hero"
  className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#F2F8F2] min-h-[90vh] mt-10 px-4 sm:px-8 md:px-10 py-8"
>
  {/* Left Big Card */}
  <div
    className="col-span-1 p-5 sm:p-7 relative md:row-span-4 bg-center bg-cover bg-[#007445] bg-no-repeat rounded-2xl transition-all duration-400 hover:-translate-y-2 hover:shadow-xl hover:brightness-80 min-h-[300px] sm:min-h-[400px] md:min-h-[500px]"
    style={{ backgroundImage: `url(${bgImage})` }}
  >
    <div className="flex mt-[30%] sm:mt-[35%] md:mt-[37%] text-sm relative z-10 gap-1 items-center text-[#006948] w-fit px-3 rounded-full bg-[#e6f1eb]">
      <p className="uppercase tracking-wide font-semibold">professional</p>
    </div>

    <div className="absolute inset-0 rounded-xl bg-[#007445]/80"></div>

    <p className="relative z-10 text-2xl sm:text-3xl md:text-5xl mt-2 font-semibold text-white">
      Master of Business Administration
    </p>

    <p className="relative z-10 text-sm sm:text-base text-white mt-4">
      Elevate your leadership with specialized MBA programs from India's
      top-tier institutions.
    </p>

    <Link to={"/courses"} className="relative z-10 mt-4 bg-white flex gap-1 px-5 py-2 sm:px-6 sm:py-3 rounded-xl w-fit text-[#007445] font-semibold hover:cursor-pointer">
      Explore MBA <ArrowRight />
    </Link>
  </div>

  {/* Right Top Cards */}
  <div className=" grid  grid-cols-2 gap-3 ">
    {smallCardImages.map((el, index) => {
      const Icon = el.icon;
      return (
        <div onClick={()=>toCourses()}
          key={index}
          className="relative cursor-pointer transition-all duration-400 hover:-translate-y-2 hover:shadow-xl overflow-hidden z-3 rounded-2xl w-full  flex flex-col justify-between p-5 min-h-[180px]"
        >
          <div>
            <div
              className="w-full -z-1 h-full bg-center bg-cover absolute top-0 left-0 opacity-30"
              style={{ backgroundImage: `url(${el.bgimg})` }}
            ></div>

            <p className="text-xl sm:text-2xl md:text-3xl font-semibold">
              {el.CourseName}
            </p>

            <p className="text-sm mt-3">{el.content}</p>
          </div>

          <div>
            <Icon className="text-[#006948] w-6 sm:w-8" />
          </div>
        </div>
      );
    })}
  </div>
</div>
  );
};

export default Grid;
