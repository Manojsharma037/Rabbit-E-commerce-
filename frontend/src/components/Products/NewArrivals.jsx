import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import axios from "axios";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const [newArrivals, setNewArrivals] = useState([]);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const url = `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`;
        console.log('Fetching:', url);
        const res = await axios.get(url);
        console.log('API response:', res.data);
        setNewArrivals(Array.isArray(res.data) ? res.data : []);
        setApiError(null);
      } catch (err) {
        console.error('Error fetching new arrivals:', {
          message: err.message,
          status: err.response?.status,
          data: err.response?.data,
          url: err.config?.url,
          method: err.config?.method,
        });
        setApiError(err.response?.data?.message || err.message);
        setNewArrivals([]); // prevent .map crash
      }
    };
    fetchNewArrivals();
  }, []);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startX;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => setIsDragging(false);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const amount = direction === "left" ? -300 : 300;
      container.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  const updateScrollButtons = () => {
    const c = scrollRef.current;
    if (!c) return;
    const left = c.scrollLeft;
    const rightScrollable = c.scrollWidth > left + c.clientWidth;
    setCanScrollLeft(left > 0);
    setCanScrollRight(rightScrollable);
  };

  useEffect(() => {
    const c = scrollRef.current;
    if (!c) return;
    c.addEventListener("scroll", updateScrollButtons);
    updateScrollButtons();
    return () => c.removeEventListener("scroll", updateScrollButtons);
  }, [newArrivals]);

  return (
    <section>
      <div className="container mx-auto text-center mb-10 relative">
        <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest styles freshly added.
        </p>

        <div className="absolute right-12 bottom-[-30px] flex space-x-2">
          <button onClick={() => scroll("left")} disabled={!canScrollLeft}
                  className={`p-2 rounded border bg-white ${!canScrollLeft ? "opacity-50 cursor-not-allowed" : ""}`}>
            <FiChevronLeft className="text-2xl" />
          </button>
          <button onClick={() => scroll("right")} disabled={!canScrollRight}
                  className={`p-2 rounded border bg-white ${!canScrollRight ? "opacity-50 cursor-not-allowed" : ""}`}>
            <FiChevronRight className="text-2xl" />
          </button>
        </div>
      </div>

      {apiError && (
        <div className="container mx-auto text-red-600 mb-4">
          Failed to load new arrivals: {apiError}
        </div>
      )}

      <div
        ref={scrollRef}
        className="container mx-auto overflow-x-auto flex space-x-6 px-4 pb-6 cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {newArrivals.length === 0 && !apiError && (
          <div className="text-gray-500">No new arrivals yet.</div>
        )}

        {newArrivals.map((product) => {
          const img =
            product?.image?.[0]?.url ||
            product?.images?.[0]?.url ||
            "";

          return (
            <div key={product._id} className="min-w-[250px] sm:min-w-[300px] relative rounded-lg shadow-md">
              {img ? (
                <img src={img} alt={product.name}
                     className="w-full h-[300px] object-cover rounded-t-lg" />
              ) : (
                <div className="w-full h-[300px] bg-gray-200 rounded-t-lg" />
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4 rounded-b-lg">
                <Link to={`/product/${product._id}`} className="block">
                  <h4 className="font-medium">{product.name}</h4>
                  <p className="mt-1">${product.price}</p>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default NewArrivals;
