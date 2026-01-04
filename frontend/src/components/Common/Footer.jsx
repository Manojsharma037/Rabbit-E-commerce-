import React from 'react';
import { IoLogoInstagram } from 'react-icons/io';
import { RiTwitterXLine } from 'react-icons/ri';
import { TbBrandMeta } from 'react-icons/tb';
import { Link } from 'react-router-dom';
import { FiPhoneCall } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t px-6 py-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-medium mb-4">Newsletter</h3>
          <p className="text-sm text-gray-600 mb-2">
            Be the first to hear about new products, exclusive events, and online offers.
          </p>
          <p className="font-semibold text-sm text-gray-700 mb-4">
            Sign up and get 10% off your first order.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 w-full text-sm border border-gray-300 rounded-l-md focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-4 py-2 text-sm rounded-r-md hover:bg-gray-800 transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="text-lg font-medium mb-4">Shop</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li><Link to="#">Men's Top Wear</Link></li>
            <li><Link to="#">Women's Top Wear</Link></li>
            <li><Link to="#">Men's Bottom Wear</Link></li>
            <li><Link to="#">Women's Bottom Wear</Link></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 className="text-lg font-medium mb-4">Support</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li><Link to="#">Contact Us</Link></li>
            <li><Link to="#">About Us</Link></li>
            <li><Link to="#">FAQs</Link></li>
            <li><Link to="#">Features</Link></li>
          </ul>
        </div>

        {/* Social and Contact */}
        <div>
          <h3 className="text-lg font-medium mb-4">Follow Us</h3>
          <div className="flex space-x-4 mb-4">
            <TbBrandMeta className="h-5 w-5" />
            <IoLogoInstagram className="h-5 w-5" />
            <RiTwitterXLine className="h-5 w-5" />
          </div>
          <p className="text-sm text-gray-700">Call Us</p>
          <p className="text-sm flex items-center text-gray-700">
            <FiPhoneCall className="inline-block mr-2" />
            0123-456-789
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="container mx-auto mt-6 border-t border-gray-300 pt-4">
        <p className="text-center text-sm text-gray-500">
          © 2025, compileTab. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
