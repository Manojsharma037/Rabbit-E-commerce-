const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Helper function to get a cart by user ID or guest ID
const getCart = async (userId, guestId) => {
  if (userId) {
    return await Cart.findOne({ user: userId });
  } else if (guestId) {
    return await Cart.findOne({ guestId });
  }
  return null;
};

// ✅ Helper to safely get image URL
const getProductImage = (product) => {
  if (Array.isArray(product.image) && product.image.length > 0) {
    return product.image[0]?.url || "";
  }
  return "";
};

// @route   POST /api/cart
// @desc    Add a product to the cart for a guest or logged-in user
// @access  Public
router.post("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // ✅ Get cart for user or guest
    let cart = await getCart(userId, guestId);

    if (cart) {
      // ✅ Check if product already exists in cart
      const productIndex = cart.products.findIndex(
        (p) =>
          p.productId.toString() === productId &&
          p.size === size &&
          p.color === color
      );

      if (productIndex > -1) {
        // ✅ Update quantity if product exists
        cart.products[productIndex].quantity += Number(quantity);
      } else {
        // ✅ Add new product
        cart.products.push({
          productId,
          name: product.name,
          image: getProductImage(product),
          price: product.price,
          size,
          color,
          quantity: Number(quantity),
        });
      }

      // ✅ Recalculate total price
      cart.totalPrice = cart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );

      await cart.save();
      return res.status(200).json(cart);
    } else {
      // ✅ Create a new cart for guest or user
      const newCart = await Cart.create({
        user: userId ? userId : undefined,
        guestId: guestId ? guestId : "guest_" + new Date().getTime(),
        products: [
          {
            productId,
            name: product.name,
            image: getProductImage(product),
            price: product.price,
            size,
            color,
            quantity: Number(quantity),
          },
        ],
        totalPrice: product.price * Number(quantity),
      });

      return res.status(201).json(newCart);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   GET /api/cart
// @desc    Get cart for a user or guest
// @access  Public
router.put("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  try {
    let cart = await getCart(userId, guestId);
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    const productIndex = cart.products.findIndex(
      (p) =>
        p.productId.toString() === productId &&
        p.size === size &&
        p.color === color
    );
    if (productIndex > -1) {
      // ✅ Update quantity if product exists
      if (quantity > 0) {
        cart.products[productIndex].quantity = quantity;
      } else {
        // ✅ Remove product if quantity is 0
        cart.products.splice(productIndex, 1);
      }
      cart.totalPrice = cart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      await cart.save();
      return res.status(200).json(cart);
    } else {
      return res.status(404).json({ message: "Product not found in cart" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   DELETE /api/cart
// @desc    Clear the cart for a user or guest
// @access  Public

router.delete("/", async (req, res) => {
  const { productId, size, color, guestId, userId } = req.body;

  try {
    let cart = await getCart(userId, guestId);
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const productIndex = cart.products.findIndex(
      (p) =>
        p.productId.toString() === productId &&
        p.size === size &&
        p.color === color
    );

    if (productIndex > -1) {
      cart.products.splice(productIndex, 1);
      cart.totalPrice = cart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      await cart.save();
      return res.status(200).json(cart);
    } else {
      return res.status(404).json({ message: "Product not found in cart" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   GET /api/cart
// @desc get logged in user's cart
// @access  Public
router.get("/", protect, async (req, res) => {
  const { userId, guestId } = req.body;
  try {
    const cart = await getCart(userId, guestId);
    if (cart) {
      res.json(cart);
    } else {
      res.status(404).json({ message: "Cart not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route Post /api/cart/guest
//@desc merge guest cart with user cart
//@access Public
router.post("/merge", protect, async (req, res) => {
  const { guestId } = req.body;
  try {
    const guestCart = await Cart.findOne({ guest });
    const userCart = await Cart.findOne({ user: req.user._id });
    if (guestCart) {
      if (guestCart.products.length === 0) {
        return res.status(404).json({ message: "Guest cart is empty" });
      }

      if (userCarr) {
        guestCart.products.forEach((guestitem) => {
          const productindex = userCart.products.findIndex(
            (item) =>
              item.productId.toString() === guestitem.productId.toString() &&
              item.size === guestitem.size &&
              item.color === guestitem.color
          );
          if (productindex > -1) {
            userCart.products[productindex].quantity += guestitem.quantity;
          } else {
            userCart.products.push(guestitem);
          }
        });
        userCart.totalPrice = userCart.products.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );
        await userCart.save();
        try {
          await Cart.findOneAndDelete({ guestId });
        } catch (error) {
          console.error("Error deleting guest cart:", error);
        }
        res.status(200).json(userCart);
      } else {
        // If user has no existing cart,assign guest cart to user
        guestCart.user = req.user._id;
        guestCart.guestId = undefined; // Clear guestId
        await guestCart.save();

        res.status(200).json(guestCart);
      }
    }else{
        if(userCart){
            // Guest cart has already been merged, return user cart
            res.status(200).json(userCart);
        }
        res.status(404).json({ message: "Guest cart not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
