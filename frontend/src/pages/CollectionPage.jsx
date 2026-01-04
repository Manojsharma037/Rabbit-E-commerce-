import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/Products/FilterSidebar"; // ✅ Default import

const CollectionPage = () => {
  const [products, setProducts] = useState([]);
  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const mockProducts = [
        {
          _id: 1,
          name: "Product 1",
          price: 100,
          images: [{ url: "https://picsum.photos/500/500?random=101" }],
        },
        {
          _id: 2,
          name: "Product 2",
          price: 110,
          images: [{ url: "https://picsum.photos/500/500?random=102" }],
        },
        {
          _id: 3,
          name: "Product 3",
          price: 105,
          images: [{ url: "https://picsum.photos/500/500?random=103" }],
        },
        {
          _id: 4,
          name: "Product 4",
          price: 115,
          images: [{ url: "https://picsum.photos/500/500?random=104" }],
        },
        {
          _id: 5,
          name: "Product 5",
          price: 100,
          images: [{ url: "https://picsum.photos/500/500?random=105" }],
        },
        {
          _id: 6,
          name: "Product 6",
          price: 110,
          images: [{ url: "https://picsum.photos/500/500?random=106" }],
        },
        {
          _id: 7,
          name: "Product 7",
          price: 105,
          images: [{ url: "https://picsum.photos/500/500?random=107" }],
        },
        {
          _id: 8,
          name: "Product 8",
          price: 115,
          images: [{ url: "https://picsum.photos/500/500?random=108" }],
        },
      ];
      setProducts(mockProducts);
    }, 1000);
  }, []);

  return (
    <div className="relative flex flex-col lg:flex-row px-6 py-4">
      {/* Mobile Filter Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex justify-center items-center mb-4 w-fit z-50 bg-white"
      >
        <FaFilter className="mr-2" />
        Filters
      </button>

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full bg-white shadow-lg w-64 p-4 transform transition-transform duration-300 z-50 lg:static lg:translate-x-0 lg:w-64 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <FilterSidebar />
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-30 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Product Grid */}
      <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-4 lg:mt-0 lg:ml-6 z-0">
        {products.map((product) => (
          <div key={product._id} className="border p-4 rounded shadow bg-white">
            <img
              src={product.images[0].url}
              alt={product.name}
              className="w-full h-64 object-cover rounded mb-2"
            />
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionPage;
