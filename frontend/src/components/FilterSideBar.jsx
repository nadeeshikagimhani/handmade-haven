import { useEffect } from "react";

const FilterSideBar = ({
  filters,
  setFilters,
  config,
  showFilter,
  setShowFilter
}) => {

  const toggleFilter = (key, value) => {
    setFilters(prev => {
      const existing = prev[key] || [];

      return {
        ...prev,
        [key]: existing.includes(value)
          ? existing.filter(i => i !== value)
          : [...existing, value]
      };
    });
  };

  useEffect(() => {
    document.body.style.overflow = showFilter ? "hidden" : "auto";
  }, [showFilter]);

  return (
    <>
      {/* overlay */}
      <div
        onClick={() => setShowFilter(false)}
        className={`fixed inset-0 bg-black/40 z-40 md:hidden
        ${showFilter ? "block sticky" : "hidden"}`}
      />

      {/* sidebar */}
      <div className={`
        fixed sm:static top-0 left-0 h-full w-72 sm:w-52 bg-white z-50
        transform transition-transform duration-300
        ${showFilter ? "translate-x-0" : "-translate-x-full sm:translate-x-0"}
      `}>

        {/* close button mobile */}
        <div className="sm:hidden flex justify-between p-4 mt-4">
          <h2 className="font-outfit font-bold text-xl">Filters</h2>
          <button className="cursor-pointer" onClick={() => setShowFilter(false)}>✕</button>
        </div>

        {/* FILTER RENDER */}
        {config.map(section => (
          <div key={section.key} className="p-4 border m-4 sm:m-0 sm:mb-4 rounded-lg border-gray-300">
            <p className="font-bold mb-2 font-quicksand">{section.label}</p>

            {section.options.map(option => (
              <label key={option} className="block text-sm font-quicksand font-medium">
                <input
                  type="checkbox"
                  className="mr-2"
                  onChange={() => toggleFilter(section.key, option)}
                />
                {option}
              </label>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default FilterSideBar;