import React from 'react'
import { FiTruck, FiRotateCcw, FiShield } from 'react-icons/fi'

const FeatureSection = () => {
  const features = [
    {
      icon: <FiTruck size={28} />,
      title: "FREE INTERNATIONAL SHIPPING",
      description: "On all orders over $100.00"
    },
    {
      icon: <FiRotateCcw size={28} />,
      title: "45 DAYS RETURN",
      description: "Money back guarantee"
    },
    {
      icon: <FiShield size={28} />,
      title: "SECURE CHECKOUT",
      description: "100% secured checkout process"
    }
  ]

  return (
    <section className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center space-y-2">
            <div className="text-black">{feature.icon}</div>
            <h4 className="font-semibold text-sm">{feature.title}</h4>
            <p className="text-gray-500 text-xs">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeatureSection
