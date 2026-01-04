import React from "react";

const orders = [
  {
    id: "67540d3ca67b4a70e434e092",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    createdAt: "07/12/2024 14:24:20",
    address: "New York, USA",
    items: 1,
    price: 40,
    status: "Paid",
  },
  {
    id: "67540ced3376121b361a0ed0",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    createdAt: "07/12/2024 14:23:01",
    address: "New York, USA",
    items: 5,
    price: 199.96,
    status: "Paid",
  },
];

const Profile = () => {
  return (
    <div className="p-6 bg-gray-50 flex flex-col md:flex-row gap-6">
      {/* Left Panel - dynamic height */}
      <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow self-start">
        <h2 className="text-xl font-bold mb-1">Admin User</h2>
        <p className="text-gray-600 mb-4">admin@example.com</p>
        <button className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition">
          Logout
        </button>
      </div>

      {/* Right Panel - can stretch */}
      <div className=" min-h-screen w-full md:w-2/3 bg-white p-6 rounded-lg shadow overflow-x-auto">
        <h2 className="text-xl font-bold mb-4">My Orders</h2>
        <table className="w-full table-auto text-sm border-collapse">
          <thead>
            <tr className="text-left bg-gray-100">
              <th className="p-2">Image</th>
              <th className="p-2">Order ID</th>
              <th className="p-2">Created</th>
              <th className="p-2">Shipping Address</th>
              <th className="p-2">Items</th>
              <th className="p-2">Price</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-2">
                  <img
                    src={order.image}
                    alt="product"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </td>
                <td className="p-2 font-mono text-sm">#{order.id}</td>
                <td className="p-2">{order.createdAt}</td>
                <td className="p-2">{order.address}</td>
                <td className="p-2">{order.items}</td>
                <td className="p-2">${order.price}</td>
                <td className="p-2">
                  <span className="text-green-600 bg-green-100 px-2 py-1 rounded text-xs font-medium">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Profile;
