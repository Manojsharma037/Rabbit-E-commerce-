import React, { useState } from "react";
import { Link } from "react-router-dom";
import register from "../assets/register.webp"; // you can use a different image if you want
import {registerUser} from "../redux/slices/authSlice";
import { useDispatch } from "react-redux";


const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) =>{
    e.preventDefault();
    dispatch(registerUser({name, email, password}));
  };

  return (
    <div className="flex min-h-screen">
      {/* Left: Registration Form */}
      <div className="w-full md:w-1/2 flex justify-center items-center p-6 min-h-screen">
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm">
          <div className="flex justify-center mb-4">
            <h2 className="text-xl font-semibold">Rabbit</h2>
          </div>

          <h2 className="text-2xl font-bold text-center mb-2">Create Account 👤</h2>
          <p className="text-center text-sm text-gray-600 mb-6">
            Fill in the form to register
          </p>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="Your name"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="Create a password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Register
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>

      {/* Right: Image */}
      <div className="hidden md:block md:w-1/2 h-screen">
        <img
          src={register}
          alt="Fashion register"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Register;

