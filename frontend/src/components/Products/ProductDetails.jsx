import React, { useState } from "react";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

const selectedProduct = {
  name: "Stylish Jacket",
  price: 120,
  originalPrice: 150,
  description: "This is a stylish Jacket perfect for any occasion.",
  brand: "FashionBrand",
  material: "Leather",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Red", "Black"],
  images: [
    {
      url: "https://picsum.photos/500/500?random=1",
      altText: "Stylish Jacket 1",
    },
    {
      url: "https://picsum.photos/500/500?random=2",
      altText: "Stylish Jacket 2",
    },
    {
      url: "https://picsum.photos/500/500?random=3",
      altText: "Stylish Jacket 3",
    },
  ],
};

const similarProducts = [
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
];

const ProductDetails = () => {
  const [mainImage, setMainImage] = useState(selectedProduct.images[0]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and color before adding to cart.");
    } else {
      toast.success(
        `Added ${quantity} ${selectedColor} ${selectedProduct.name} (${selectedSize}) to cart.`
      );
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Thumbnails */}
        <div className="flex md:flex-col gap-3 md:col-span-1 justify-center">
          {selectedProduct.images.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt={img.altText}
              onClick={() => setMainImage(img)}
              className={`w-16 h-16 object-cover cursor-pointer rounded border ${
                img.url === mainImage.url ? "border-black" : "border-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Main Image */}
        <div className="md:col-span-2 flex justify-center items-center">
          <img
            src={mainImage.url}
            alt={mainImage.altText}
            className="w-full max-w-[400px] rounded-lg shadow"
          />
        </div>

        {/* Product Info Panel */}
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-3xl font-bold">{selectedProduct.name}</h1>
          <div className="text-xl font-semibold text-black">
            ${selectedProduct.price}
            <span className="text-gray-400 line-through ml-2">
              ${selectedProduct.originalPrice}
            </span>
          </div>
          <p className="text-gray-700">{selectedProduct.description}</p>

          {/* Colors */}
          <div>
            <strong>Colors:</strong>
            <div className="flex mt-1 space-x-2">
              {selectedProduct.colors.map((color) => (
                <div
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                    selectedColor === color
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color.toLowerCase() }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <strong>Sizes:</strong>
            <div className="flex space-x-2 mt-1">
              {selectedProduct.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 rounded border ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "text-black border-gray-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center space-x-4 mt-2">
            <strong>Quantity:</strong>
            <div className="flex items-center border px-3 py-1 rounded">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-2"
              >
                -
              </button>
              <span className="px-2">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-2"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="mt-4 bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Add to Cart
          </button>

          {/* Characteristics */}
          <div className="pt-4 text-sm text-gray-600">
            <p>
              <strong>Brand:</strong> {selectedProduct.brand}
            </p>
            <p>
              <strong>Material:</strong> {selectedProduct.material}
            </p>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      <div className="mt-12">
        <h2 className="text-2xl text-center font-medium mb-4">
          You May Also Like
        </h2>
        <ProductGrid products={similarProducts} />
      </div>
    </div>
  );
};

export default ProductDetails;
