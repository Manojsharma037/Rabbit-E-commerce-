const express = require("express");
const checkout = require("../models/Checkout");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

//@route   POST /api/checkout
//@desc    Create a new order
//@access  Private
router.post("/", protect, async (req, res) => {
    const {checkoutItems, shippingAddress, paymentMethod, toalPrice} = req.body;
    if(!checkoutItems || checkoutItems.length === 0){
        return res.status(400).json({message: "no items in checkout"});
    }
    try{
        // Create a new checkout session
        const newCheckout = new Checkout({
            user:req.user._id,
            checkoutItems: checkoutItems,
            shippingAddress,
            paymentMethod,
            totalPrice,
            isPaid: false,
        });
        console.log(`Checkout created for user ${req.user._id}`);
        res.status(201).json(newCheckout);
    }catch(error){
        console.error("Error creating checkout:", error);
        res.status(500).json({message: "Server error"});  
    }
});

//@route PUT /api/checkout/:id/pay
//@desc Update checkout to mark as paid after successful payment
//@access Private

router.put("/:id/pay", protect, async (req, res) => {
    const{paymentStatus, paymentDetails} = req.body;
    try{
        const checkout = await Checkout.findById(req.params.id);
        if(!checkout){
            return res.status(404).json({message: "Checkout not found"});
        }
        if(paymentStatus=== "Paid"){
            checkout.isPaid = true;
            checkout.paidAt = Date.now();
            checkout.paymentStatus = paymentStatus;
            checkout.paymentDetails = paymentDetails;
            await checkout.save();
            res.status(200).json(checkout);
        }else{
            return res.status(400).json({message: "Payment not successful"});
        }
    }catch(error){
        res.status(500).json({message: "Server error"});
    }
});

//@route post /api/checkout/:id/confirm
//@desc Confirm checkout and create order
//@access Private
router.post("/:id/finalize", protect, async (req, res) => {
    try{
        const checkout = await Checkout.findById(req.params.id);
        if(!checkout){
            return res.status(404).json({message: "Checkout not found"});
        }
        if(checkout.isPaid && checkout.isFinalized){
            // create final orde based on chekout details
            const finalOrder = await Order.create({
                user: checkout.user,
                orderItems: checkout.OrderItems,
                shippingAddress: checkout.shippingAddress,
                paymentMethod: checkout.paymentMethod,
                totalPrice: checkout.totalPrice,
                isPaid: true,
                paidAt: checkout.paidAt,
                isDelivered: false,
                paymentStatus: "Paid",
                paymentDetails: checkout.paymentDetails,
            });
            checkout.isFinalized = true;
            checkout.finalizedAt = Date.now();
            await checkout.save();
            // Delete the cart associated with the user
            await Cart.findOneAndDelete({user: checkout.user});
            res.status(201).json(finalOrder);
        }else if(checkout.isFinalized){
            return res.status(400).json({message: "Checkout already finalized"});
        }else{
            return res.status(400).json({message: "Checkout not paid yet"});
        }
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Server error"});
    }
});

module.exports = router;















