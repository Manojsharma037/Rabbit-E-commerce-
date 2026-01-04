import React from "react";

const checkout = {
  _id: "12323",
  created: new Date("2024-12-13"),
  checkoutItems: [
    {
      productId: "1",
      name: "Jacket",
      size: "M",
      color: "Black",
      quantity: 1,
      price: 150,
      image: "https://picsum.photos/150?random=1",
    },
    {
      productId: "2",
      name: "T-shirt",
      size: "M",
      color: "Black",
      quantity: 2,
      price: 120,
      image: "https://picsum.photos/150?random=2",
    },
  ],
  shippingAddress: {
    address: "123 Fashion Street",
    city: "New York",
    postalCode: "10001",
    confirmed: true,
  },
  paymentMethod: "PayPal",
};

const OrderConfirmationPage = () => {
  const calculateEstimatedDelivery = (createdAt) => {
    const orderDate = new Date(createdAt);
    orderDate.setDate(orderDate.getDate() + 10); // 10 days later
    return orderDate.toLocaleDateString("en-GB"); // dd/mm/yyyy
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white text-sm">
      <h1 className="text-3xl font-bold text-center text-emerald-700 mb-8">
        Thank You for Your Order!
      </h1>

      <div className="mb-6 flex justify-between items-start">
        <div>
          <h2 className="text-base font-semibold">Order ID: {checkout._id}</h2>
          <p className="text-gray-600 text-sm">
            Order date: {new Date(checkout.created).toLocaleDateString("en-GB")}
          </p>
        </div>
        <div>
          <p className="text-emerald-700 text-sm font-medium">
            Estimated Delivery: {calculateEstimatedDelivery(checkout.created)}
          </p>
        </div>
      </div>

      <div className="mb-10 space-y-4">
        {checkout.checkoutItems.map((item) => (
          <div key={item.productId} className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600 text-xs">
                  {item.color.toLowerCase()} | {item.size}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium">${item.price}</p>
              <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Payment and Delivery side-by-side */}
      <div className="grid grid-cols-2 gap-6 mt-10">
        <div>
          <h4 className="text-sm font-semibold mb-1">Payment</h4>
          <p className="text-gray-700 text-sm">{checkout.paymentMethod}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-1">Delivery</h4>
          <p className="text-gray-700 text-sm">
            {checkout.shippingAddress.address}
            <br />
            {checkout.shippingAddress.city}, USA
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
