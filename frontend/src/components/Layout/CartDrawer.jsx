import React from 'react';
import { IoMdClose } from 'react-icons/io';
import CartContents from '../Cart/CartContents';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const navigate = useNavigate();
  const handleCheckout = () => {
    navigate('/checkout');
  };  
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[30rem] h-full bg-white shadow-lg transform
      transition-transform duration-300 flex flex-col z-50 ${
        drawerOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Close button */}
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-lg font-semibold">Your Cart</h2>
        <button onClick={toggleCartDrawer}>
          <IoMdClose className="h-6 w-6 text-gray-600" />
        </button>
      </div>

      {/* Cart content area (scrollable) */}
      <CartContents/>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Replace these with dynamic cart items */}
        
      </div>

      {/* Checkout button fixed at the bottom */}
      <div className="p-4 border-t">
        <button onClick={handleCheckout} className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 transition">
          Checkout
        </button>
        <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>
          Shipping, taxes, and discount codes calculated at Checkout
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
