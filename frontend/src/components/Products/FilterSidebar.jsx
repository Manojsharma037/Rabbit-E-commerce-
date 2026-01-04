import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFilters = {
    category: searchParams.get("category") || "",
    gender: searchParams.get("gender") || "",
    colors: searchParams.getAll("colors"),
    sizes: searchParams.getAll("sizes"),
    materials: searchParams.getAll("materials"),
    brands: searchParams.getAll("brands"),
    price: parseInt(searchParams.get("price") || "90"),
  };

  const [filters, setFilters] = useState(initialFilters);

  const updateURLParams = (updatedFilters) => {
    const params = new URLSearchParams();
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v));
      } else if (value !== "") {
        params.set(key, value);
      }
    });
    setSearchParams(params);
  };

  useEffect(() => {
    updateURLParams(filters);
  }, [filters]);

  const handleCheckbox = (key, value) => {
    setFilters((prev) => {
      const updated = prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value];
      return { ...prev, [key]: updated };
    });
  };

  const handleRadio = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSlider = (e) => {
    setFilters((prev) => ({ ...prev, price: Number(e.target.value) }));
  };

  return (
    <div className="w-full lg:w-64 rounded p-2 overflow-y-auto max-h-[90vh]">
      <h2 className="text-lg font-semibold">Filter</h2>

      {/* Category */}
      <div>
        <p className="font-medium mb-2">Category</p>
        {["Top Wear", "Bottom Wear"].map((cat) => (
          <label key={cat} className="flex items-center gap-2 mb-1">
            <input
              type="radio"
              name="category"
              value={cat}
              checked={filters.category === cat}
              onChange={() => handleRadio("category", cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Gender */}
      <div>
        <p className="font-medium mb-2">Gender</p>
        {["Men", "Women"].map((gender) => (
          <label key={gender} className="flex items-center gap-2 mb-1">
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={filters.gender === gender}
              onChange={() => handleRadio("gender", gender)}
            />
            {gender}
          </label>
        ))}
      </div>

      {/* Color */}
      <div>
        <p className="font-medium mb-2">Color</p>
        <div className="flex flex-wrap gap-2">
          {["red", "blue", "black", "green", "yellow", "gray", "white", "pink", "beige", "navy"].map((color) => (
            <button
              key={color}
              onClick={() => handleCheckbox("colors", color)}
              className={`w-6 h-6 rounded-full border-2 ${
                filters.colors.includes(color) ? "ring-2 ring-offset-2" : ""
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <p className="font-medium mb-2">Size</p>
        {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
          <label key={size} className="flex items-center gap-2 mb-1">
            <input
              type="checkbox"
              value={size}
              checked={filters.sizes.includes(size)}
              onChange={() => handleCheckbox("sizes", size)}
            />
            {size}
          </label>
        ))}
      </div>

      {/* Material */}
      <div>
        <p className="font-medium mb-2">Material</p>
        {["Cotton", "Wool", "Denim", "Polyester", "Silk", "Linen", "Viscose", "Fleece"].map((mat) => (
          <label key={mat} className="flex items-center gap-2 mb-1">
            <input
              type="checkbox"
              value={mat}
              checked={filters.materials.includes(mat)}
              onChange={() => handleCheckbox("materials", mat)}
            />
            {mat}
          </label>
        ))}
      </div>

      {/* Brand */}
      <div>
        <p className="font-medium mb-2">Brand</p>
        {["Urban Threads", "Modern Fit", "Street Style", "Beach Breeze", "Fashionista", "ChicStyle"].map((brand) => (
          <label key={brand} className="flex items-center gap-2 mb-1">
            <input
              type="checkbox"
              value={brand}
              checked={filters.brands.includes(brand)}
              onChange={() => handleCheckbox("brands", brand)}
            />
            {brand}
          </label>
        ))}
      </div>

      {/* Price Range */}
      <div>
        <p className="font-medium mb-2">Price Range</p>
        <input
          type="range"
          min="0"
          max="100"
          value={filters.price}
          onChange={handleSlider}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span>$0</span>
          <span>${filters.price}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
