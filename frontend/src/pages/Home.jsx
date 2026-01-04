import React from 'react';
import Hero from "../components/Layout/Hero";
import GenderCollectionSection from "../components/Products/GenderCollectionSection";
import NewArrivals from '../components/Products/NewArrivals';
import ProductDetails from '../components/Products/ProductDetails';
import ProductGrid from '../components/Products/ProductGrid';
import FeaturedCollection from '../components/Products/FeaturedCollection';
import FeatureSection from '../components/Products/FeatureSection';

const placeholderproducts = [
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
    name: "Product 1",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=105" }],
  },
  {
    _id: 2,
    name: "Product 6",
    price: 110,
    images: [{ url: "https://picsum.photos/500/500?random=106" }],
  },
  {
    _id: 3,
    name: "Product 7",
    price: 105,
    images: [{ url: "https://picsum.photos/500/500?random=107" }],
  },
  {
    _id: 4,
    name: "Product 8",
    price: 115,
    images: [{ url: "https://picsum.photos/500/500?random=108" }],
  },
]



const Home = () => {
  return (
    <div>
        <Hero />
        <GenderCollectionSection/>
        <NewArrivals/>
        {/*Best seller */}
        <h2 className='text-3xl text-center font-bold mb-4'>Best Seller</h2>
        <ProductDetails/>
        <div className='container mx-auto'>
            <h2 className='text-3xl text-center font-bold mb-4'>
              Top Wears For Women
            </h2>
            <ProductGrid products={placeholderproducts} />
        </div>

        < FeaturedCollection/>
        <FeatureSection/>
    </div>
  );
};

export default Home;
