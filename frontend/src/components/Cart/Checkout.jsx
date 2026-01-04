import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PayPalButton from "./PayPalButton";

const Checkout = () => {
  const navigate = useNavigate();

  const [showPaymentButton, setShowPaymentButton] = useState(false);

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
    paymentMethod: "paypal",
  });

  const product = {
    name: "Classic Oxford Button-Down Shirt",
    size: "S",
    color: "Red",
    image: "https://picsum.photos/seed/shirt/100/100",
    price: 39.99,
  };

  const handlePaymentSuccess = (details) => {
    console.log("Payment Successful:", details);
    navigate("/order-confirmation");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateCheckout = (e) => {
    e.preventDefault();

    const requiredFields = [
      "email",
      "firstName",
      "lastName",
      "address",
      "city",
      "postalCode",
      "country",
      "phone",
    ];

    const allFilled = requiredFields.every((field) => form[field].trim() !== "");

    if (!allFilled) {
      alert("Please fill all required fields.");
      return;
    }

    setShowPaymentButton(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
        {/* LEFT - Checkout Form */}
        <form
          className="bg-white rounded-lg shadow-md p-8"
          onSubmit={handleCreateCheckout}
        >
          <h2 className="text-2xl font-bold mb-6">CHECKOUT</h2>

          <div className="mb-4">
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <h3 className="text-lg font-semibold mt-6 mb-4">Delivery</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">First name</label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Last name</label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block font-medium mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block font-medium mb-1">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Postal Code</label>
              <input
                type="text"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block font-medium mb-1">Country</label>
            <input
              type="text"
              name="country"
              value={form.country}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="mt-4">
            <label className="block font-medium mb-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Payment Method */}
          <div className="mt-6">
            <p className="font-medium mb-2">Payment Method</p>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value="paypal"
                checked={form.paymentMethod === "paypal"}
                onChange={handleChange}
              />
              PayPal
            </label>
            <label className="flex items-center gap-2 mt-2">
              <input
                type="radio"
                name="paymentMethod"
                value="razorpay"
                checked={form.paymentMethod === "razorpay"}
                onChange={handleChange}
              />
              Razorpay (Coming Soon)
            </label>
          </div>

          <div className="mt-6">
            {!showPaymentButton ? (
              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
              >
                Continue to Payment
              </button>
            ) : (
              <div>
                <h3 className="text-lg mb-4">Pay with {form.paymentMethod}</h3>
                {form.paymentMethod === "paypal" && (
                  <PayPalButton
                    amount={product.price}
                    onSuccess={handlePaymentSuccess}
                    onError={() => alert("Payment failed. Try again")}
                  />
                )}
                {form.paymentMethod === "razorpay" && (
                  <p className="text-red-600 mt-2">Razorpay is not integrated yet.</p>
                )}
              </div>
            )}
          </div>
        </form>

        {/* RIGHT - Order Summary */}
        <div className="bg-white rounded-lg shadow-md p-8 h-fit">
          <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
          <div className="flex gap-4 mb-4">
            <img
              src={product.image}
              alt="product"
              className="w-20 h-20 object-cover rounded border"
            />
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="text-sm text-gray-600">Size: {product.size}</p>
              <p className="text-sm text-gray-600">Color: {product.color}</p>
            </div>
          </div>

          <div className="border-t pt-4 text-sm text-gray-700 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>€{product.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>€{product.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
