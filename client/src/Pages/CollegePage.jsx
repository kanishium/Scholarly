import { useLocation } from "react-router-dom";
import CollegeHeader from "../components/collegepage/CollegeHeader";
import CollegeTabs from "../components/collegepage/CollegeTabs";

const CollegePage = () => {
  const location = useLocation();
  const college = location.state;

  if (!college) return <p>No data</p>;

  return (
    <div className="bg-gray-50 min-h-screen">
      
      <CollegeHeader college={college} />
      {/* <CollegeTabs /> */}

      {/* Sections */}
      <div className="px-6 md:px-16 py-8 space-y-16">

        <section id="overview"><h2>Overview</h2></section>
        <section id="courses"><h2>Courses</h2></section>
        <section id="admissions"><h2>Admissions</h2></section>
        <section id="fees"><h2>Fees</h2></section>
        <section id="placements"><h2>Placements</h2></section>
        <section id="reviews"><h2>Reviews</h2></section>
      </div>
    </div>
  );
};

export default CollegePage;