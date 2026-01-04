// src/pages/MyOrdersPage.jsx

import React from "react";
import { Link } from "react-router-dom";

const mockOrders = [
  {
    _id: "1",
    image: "https://picsum.photos/150?random=1", // Replace with real image
    date: "2024-06-20",
    total: 259,
    isPaid: true,
    isDelivered: false,
  },
  {
    _id: "2",
    image: "https://picsum.photos/150?random=2", // Replace with real image
    date: "2024-06-10",
    total: 139,
    isPaid: true,
    isDelivered: true,
  },
];

const MyOrdersPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-6 bg-white">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {mockOrders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table className="min-w-full border border-gray-200 text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4">Image</th>
              <th className="py-2 px-4">Order ID</th>
              <th className="py-2 px-4">Date</th>
              <th className="py-2 px-4">Total</th>
              <th className="py-2 px-4">Paid</th>
              <th className="py-2 px-4">Delivered</th>
              <th className="py-2 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr key={order._id} className="border-t">
                <td className="py-2 px-4">
                  <img
                    src={order.image}
                    alt={`Order ${order._id}`}
                    className="w-10 h-10 rounded object-cover"
                  />
                </td>
                <td className="py-2 px-4 font-medium text-blue-600">{order._id}</td>
                <td className="py-2 px-4">{order.date}</td>
                <td className="py-2 px-4">€{order.total}</td>
                <td className="py-2 px-4">{order.isPaid ? "Yes" : "No"}</td>
                <td className="py-2 px-4">{order.isDelivered ? "Yes" : "No"}</td>
                <td className="py-2 px-4">
                  <Link
                    to={`/order/${order._id}`}
                    className="text-blue-500 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyOrdersPage;
