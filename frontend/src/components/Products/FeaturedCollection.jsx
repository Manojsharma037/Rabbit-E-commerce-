import React from 'react'

const FeaturedCollection = () => {
  return (
    <section className="bg-green-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 h-[90vh] overflow-hidden">
        
        {/* Left Text Block */}
        <div className="flex flex-col justify-center px-6 py-10 md:py-0">
          <h4 className="text-sm text-gray-600 mb-2 font-semibold">
            Comfort and Style
          </h4>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Apparel made for your everyday life
          </h1>
          <p className="text-gray-600 mb-6 text-lg">
            Discover high-quality, comfortable clothing that effortlessly blends fashion and function.
            Designed to make you look and feel great every day.
          </p>
          <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition duration-300">
            Shop Now
          </button>
        </div>

        {/* Right Image Full Height */}
        <div className="h-full w-full">
          <img
            src="https://images.pexels.com/photos/4325460/pexels-photo-4325460.jpeg"
            alt="Yoga Apparel Group"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default FeaturedCollection