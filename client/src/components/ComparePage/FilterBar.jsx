function FilterBar({ filters, setFilters }) {

    const streams = [
        { name: "Engineering", count: 148 },
        { name: "Management", count: 96 },
        { name: "Medical", count: 62 },
        { name: "Law", count: 44 },
        { name: "Design", count: 38 },
        { name: "Arts & Humanities", count: 55 },
    ];

    const durations = [
        { name: "4 Years", count: 98 },
        { name: "3 Years", count: 74 },
        { name: "2 Years (PG)", count: 52 },
        { name: "5 Years", count: 18 },
    ];

    // 🔥 handle checkbox toggle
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