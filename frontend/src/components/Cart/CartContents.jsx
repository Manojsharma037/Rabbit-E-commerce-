import React, { useState } from 'react';
import { RiDeleteBin3Line } from 'react-icons/ri';

const CartContents = () => {
  const [cartProducts, setCartProducts] = useState([
    {
      productId: 1,
      name: 'T-shirt',
      size: 'M',
      color: 'Red',
      quantity: 1,
      price: 15,
      image: 'https://picsum.photos/200?random=1',
    },
    {
      productId: 2,
      name: 'Shirt',
      size: 'L',
      color: 'Blue',
      quantity: 1,
      price: 25,
      image: 'https://picsum.photos/200?random=2',
    },
  ]);

  // ➕ Increase quantity
  const increaseQuantity = (index) => {
    const updated = [...cartProducts];
    updated[index].quantity += 1;
    setCartProducts(updated);
  };

  // ➖ Decrease quantity
  const decreaseQuantity = (index) => {
    const updated = [...cartProducts];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setCartProducts(updated);
    }
  };

  // 🗑️ Delete product
  const deleteProduct = (index) => {
    const updated = [...cartProducts];
    updated.splice(index, 1);
    setCartProducts(updated);
  };

  return (
    <div>
      {cartProducts.map((product, index) => (
        <div
          key={product.productId}
          className="flex items-start justify-between py-4 border-b"
        >
          <div className="flex items-start">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 object-cover mr-4 rounded"
            />
            <div>
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-500">
                Size: {product.size} | Color: {product.color}
              </p>
              <div className="flex items-center mt-2">
                <button
                  className="border rounded px-2 pt-1 text-xl font-medium"
                  onClick={() => decreaseQuantity(index)}
                >
                  -
                </button>
                <span className="mx-4">{product.quantity}</span>
                <button
                  className="border rounded px-2 pt-1 text-xl font-medium"
                  onClick={() => increaseQuantity(index)}
                >
                  +
                </button>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="font-medium">
              ${product.price * product.quantity}
            </p>
            <button onClick={() => deleteProduct(index)}>
              <RiDeleteBin3Line className="h-6 w-6 mt-2 text-red-600 hover:text-red-800" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContents;
