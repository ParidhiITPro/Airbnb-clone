import React from "react";

const CategoryChips = ({ categories, selected, setSelected }) => {
  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-3 border-b bg-white">
      <div className="flex gap-3 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full border text-sm ${
              selected === cat
                ? "bg-rose-600 text-white"
                : "bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryChips;
