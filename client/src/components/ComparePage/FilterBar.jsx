import React, { useEffect, useState } from 'react'
import axios from "axios";
function FilterBar({ filters, setFilters }) {
    const [colleges, setColleges] = useState([]);
    const getStream = (course) => {
        if (course.includes("Tech")) return "Engineering";
        if (course.includes("MBA") || course.includes("BBA")) return "Management";
        if (course.includes("Medical") || course.includes("MBBS")) return "Medical";
        if (course.includes("LLB")) return "Law";
        return "General";
    };

    const streamCounts = {};

    colleges.forEach(college => {
        college.courses.forEach(course => {
            const stream = getStream(course);
            streamCounts[stream] = (streamCounts[stream] || 0) + 1;
        });
    });

    const streams = Object.entries(streamCounts).map(([name, count]) => ({
        name,
        count
    }));

    const getDuration = (course) => {
        if (course.includes("B.Tech")) return "4 Years";
        if (course.includes("MBA")) return "2 Years";
        if (course.includes("BBA")) return "3 Years";
        return "3 Years";
    };

    const durationCounts = {};

    colleges.forEach(college => {
        college.courses.forEach(course => {
            const duration = getDuration(course);
            durationCounts[duration] = (durationCounts[duration] || 0) + 1;
        });
    });

    const durations = Object.entries(durationCounts).map(([name, count]) => ({
        name,
        count
    }));

    useEffect(() => {
        const fetchColleges = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/colleges");
                setColleges(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchColleges();
    }, []);

    // handle checkbox toggle
    const handleChange = (type, value) => {
        setFilters((prev) => {
            const alreadySelected = prev[type].includes(value);

            return {
                ...prev,
                [type]: alreadySelected
                    ? prev[type].filter((item) => item !== value)
                    : [...prev[type], value],
            };
        });
    };
    const renderSection = (title, type, data) => (
        <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-500 tracking-wider mb-3">
                {title}
            </h3>

            <div className="space-y-3">
                {data.map((item, index) => (
                    <label
                        key={index}
                        className="flex items-center justify-between cursor-pointer"
                    >
                        {/* Left side */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={filters[type].includes(item.name)}
                                onChange={() => handleChange(type, item.name)}
                                className="accent-green-600 w-4 h-4"
                            />
                            <span className="text-sm text-gray-700">{item.name}</span>
                        </div>

                        {/* Count badge */}
                        <span className="text-xs bg-gray-200 px-2 py-1 rounded-full text-gray-600">
                            {item.count}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-72 bg-gray-100 p-6 rounded-2xl shadow-xl ">

            <h2 className="text-lg font-semibold mb-6">Filters</h2>
            {renderSection("STREAM", "stream", streams)}
            {renderSection("DURATION", "duration", durations)}
        </div>
    );
}

export default FilterBar;