import React from 'react'

const FilterBar = ({ filters, setFilters }) => {
    const handleChange = (category, value) => {
        setFilters((prev) => {
            const updated = prev[category].includes(value)
                ? prev[category].filter((v) => v !== value)
                : [...prev[category], value];

            return { ...prev, [category]: updated };
        });
    };
    const streamOptions = [
        "Engineering",
        "Management",
        "Medical",
        "Arts & Humanities"
    ];

    const durationOptions = [
        "4 Years",
        "3 Years",
        "2 Years"
    ];

    return (
        <div className="bg-white p-4 rounded-lg shadow">

            <h2 className="font-semibold mb-4">Filters</h2>

            {/* STREAM */}
            <p className="font-medium">Stream</p>
            {streamOptions.map((item) => (
                <label key={item} className="block">
                    <input
                        type="checkbox"
                        checked={filters.stream.includes(item)}
                        onChange={() => handleChange("stream", item)}
                    />
                    {item}
                </label>
            ))}

            <p className="font-medium mt-4">Duration</p>

{durationOptions.map((item) => (
  <label key={item} className="block">
    <input
      type="checkbox"
      checked={filters.duration.includes(item)}
      onChange={() => handleChange("duration", item)}
    />
    {item}
  </label>
))}

        </div>
    )
}

export default FilterBar