import { ArrowUpRight } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom';

const FeatureColleges = () => {

    const colleges = [
        {
            name: "VIT",
            fullName: "VIT Vellore",
            location: "Vellore, Tamil Nadu",
            avg: "₹8.2 LPA",
            courses: "B.Tech · MBA · MCA",
            cutoff: "89%",
            rating: "4.6",
            reviews: "2.1k",
        },
        {
            name: "SRM",
            fullName: "SRM Institute of Technology",
            location: "Chennai, Tamil Nadu",
            avg: "₹7.1 LPA",
            courses: "B.Tech · BCA · MBA",
            cutoff: "82%",
            rating: "4.3",
            reviews: "1.8k",
        },
        {
            name: "Amity",
            fullName: "Amity University Noida",
            location: "Noida, Uttar Pradesh",
            avg: "₹6.5 LPA",
            courses: "MBA · BBA · LLB",
            cutoff: "75%",
            rating: "4.1",
            reviews: "1.3k",
        },
    ];



    return (
        <div className="px-6 md:px-10 py-12 bg-gray-50">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                    <h2 className="text-4xl font-semibold mb-2">
                        Featured Partner Colleges
                    </h2>
                    <p className="text-gray-500 text-sm">
                        Top-rated institutions in our network with verified data
                    </p>
                </div>

                <Link to={"/universities"} className="flex items-center text-green-700 font-medium cursor-pointer mt-4 md:mt-0">
                    View all 500+
                    <ArrowUpRight className="ml-1 w-4 h-4" />
                </Link>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {colleges.map((college, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl  border-[#006948] border-1 hover:shadow-lg transition"
                    >

                        {/* Top */}
                        <div className="bg-green-200 rounded-t-2xl p-8 text-center relative">
                            <span className="absolute top-3 right-3 bg-green-600 text-white text-xs px-2 py-1 rounded-md">
                                NAAC
                            </span>
                            <h3 className="text-2xl font-bold text-green-900">
                                {college.name}
                            </h3>
                        </div>

                        {/* Body */}
                        <div className="p-6 mt-1 space-y-3">
                            <div>
                                <h4 className="font-semibold">{college.fullName}</h4>
                                <p className="text-sm text-gray-500">
                                    📍 {college.location}
                                </p>
                            </div>

                            {/* Tags */}
                            <div className="flex mt-5 flex-wrap gap-2 text-xs">
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md">
                                    Avg. {college.avg}
                                </span>
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md">
                                    {college.courses}
                                </span>
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md">
                                    Cutoff {college.cutoff}
                                </span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex justify-between items-center px-5 mt-5 pb-5">
                            <p className="text-sm text-gray-600">
                                ⭐ {college.rating} ({college.reviews} reviews)
                            </p>

                            <Link to={"/universities"} className="border border-green-600 text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-green-600 hover:text-white transition">
                                View Profile
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FeatureColleges