import {
  ArrowUpRightIcon,
  CircleArrowRightIcon,
  CircleCheck,
  Code,
  GraduationCap,
  Scale,
  WeightIcon,
} from "lucide-react";
import React from "react";
import Card from "../Compare/Card";
import { useNavigate } from "react-router-dom";

const Compare = () => {
    const cardsData = [
  {id:1,
    title: "Online MBA Comparison",
    description:
      "Analyze top 15 B-Schools offering Online MBA degrees in India for 2024.",
    features: ["ROI Analysis", "Alumni Network"],
    icon: Scale,
  },
  {id:2,
    title: "MCA & Data Science",
    description:
      "Technical degree comparison with focus on curriculum and lab facilities.",
    features: ["Tech Stack Review", "Capstone Projects"],
    icon: Code
  },
  {id:3,
    title: "Undergraduate Programs",
    description:
      "BBA, BCA, and B.Com programs for school leavers seeking flexible learning.",
    features: ["Foundation Support", "Global Recognition"],
    icon: GraduationCap
  },
];

const navigate=useNavigate();
const tocourse=()=>{
  navigate("/compare")
}
  return (<div id="addmission" className="bg-[#F2F8F2]">

  {/* TOP SECTION */}
  <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 px-4 sm:px-8 md:px-10 py-8">

    <div className="text-center md:text-left">
      <p className="text-2xl sm:text-3xl md:text-4xl font-semibold">
        Compare & Decide
      </p>

      <p className="text-sm sm:text-base w-full md:w-[70%] text-[#536176] mt-2 mx-auto md:mx-0">
        Detailed analytical comparison across 50+ parameters including fees,
        placement, and faculty.
      </p>
    </div>

    <div
      onClick={tocourse}
      className="hover:cursor-pointer flex items-center justify-center md:justify-end gap-1 text-sm sm:text-base font-semibold text-[#006948]"
    >
      View all Comparisons
      <ArrowUpRightIcon />
    </div>

  </div>

  {/* CARDS GRID */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-8 md:px-10 pb-10">
    {cardsData.map((el) => {
      return <Card key={el.id} el={el} />;
    })}
  </div>

</div>
  );
};

export default Compare;
