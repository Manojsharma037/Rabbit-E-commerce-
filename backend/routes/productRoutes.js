const express = require('express');
const Product = require('../models/Product');
const { protect,admin } = require('../middleware/authMiddleware'); // Import the auth middleware

const router = express.Router();

//@route POST/api/products
//@desc  Create a new product
//@access Private
router.post('/', protect,admin, async (req, res) => {
    try{
       const{
              name,
              description,
              price,
              discountPrice,
              countInStock,
              category,
              brand,
              sizes,
              colors,
              collections,
              material,
              gender,
              images,
              isFeatured,
              isPublished,
              tags,
              dimensions,
              weight,
              sku,
       } = req.body;
       const product = new Product({
              name,
              description,
              price,
              discountPrice,
              countInStock,
              category,
              brand,
              sizes,
              colors,
              collections,
              gender,
              material,
              images,
              isFeatured,
              isPublished,
              tags,
              dimensions,
              weight,
              sku,
              user: req.user._id, // Attach the user ID from the request
       })
       const createdProduct = await product.save();
       res.status(201).json(createdProduct);
    }catch (error) {
    console.error(error);
    // if (error.code === 11000) {
    //   return res.status(400).json({
    //     message: 'Duplicate field value entered',
    //     field: error.keyValue,
    //   }); 
    // }
    res.status(500).send('Server error');
}
});

//@route PUT/api/products/:id
//@desc  Update a product
//@access Private
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const{
              name,
              description,
              price,
              discountPrice,
              countInStock,
              category,
              brand,
              sizes,
              colors,
              collections,
              gender,
              material,
              images,
              isFeatured,
              isPublished,
              tags,
              dimensions,
              weight,
              sku,
       } = req.body;
       // find the product by ID
       const product = await Product.findById(req.params.id);
       if(product){
        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.discountPrice = discountPrice|| product.discountPrice;
        product.countInStock = countInStock || product.countInStock;
        product.category = category || product.category;
        product.brand = brand || product.brand;
        product.sizes = sizes || product.sizes;
        product.colors = colors || product.colors;
        product.collections = collections || product.collections;
        product.material = material || product.material;
        product.gender = gender || product.gender;
        product.isFeatured = isFeatured !==undefined ? isFeatured :  product.isFeatured;
        product.isPublished = isPublished !==undefined ? isPublished :  product.isPublished;
        product.tags = tags || product.tags;
        product.dimensions = dimensions || product.dimensions;
        product.weight = weight || product.weight;
        product.sku = sku || product.sku;
        product.images = images || product.images;

        // Save the updated product
         const updatedProduct = await product.save();
         res.json(updatedProduct);
       }else{
            res.status(404).json({ message: 'Product not found' });
       }
    } catch (error) {
        console.error(error);
        res.status(500).send("Server error");
    }
})
//@route DeLETE/api/products/:id
//@desc  Delete a product By ID
//@access Private/admin

router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if(product){
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    }else{
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error('error')
    res.status(500).send('Server error');
  }
});

//@route GET/api/products
//@desc  Get all products with optional filters
//@access Public
router.get('/', async (req, res) => {
  try {
    const {
      collectionQuery, size, color, gender,
      minPrice, maxPrice, sortBy, search,
      category, material, brand, limit,
    } = req.query;

    let query = {};

    // Collection filter
    if (collectionQuery && collectionQuery.toLowerCase() !== 'all'){
      query.collections = collection;
    }

    // Category filter
    if (category && category.toLowerCase() !== 'all') {
      query.category = category;
    }

    // Material, brand, size filters
    if (material) {
      query.material = { $in: material.split(',') };
    }

    if (brand) {
      query.brand = { $in: brand.split(',') };
    }

    if (size) {
      query.sizes = { $in: size.split(',') };
    }

    if (color) {
      query.colors = { $in: [color] };
    }

    if (gender) {
      query.gender = gender;
    }

    // Price filtering
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Sorting
    let sort = {};
    if(sortBy){
      switch(sortBy){
        case "priceAsc":
          sort = { price: -1 };
          break;
        case "priceDesc":
          sort = { price: -1 };
          break;
        case "popularity":
          sort = { rating: -1 };
          break;
         default:
          break; 
      }
    }
    let products = await Product.find(query)
      .sort(sort)
      .limit(Number(limit) || 0);
    res.json(products);  
  } catch (error) {
    console.error(error);
    res.status(500).json('Server Error');
  }
});

router.get("/best-seller", async(req,res) =>{
  try {
    const bestSeller = await Product.findOne().sort({rating: -1});
    if(bestSeller){
      res.json(bestSeller);
    }else{
      res.status(404).json({message: "No best seller found"});
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
})

//@route GET /api/product/new-arrivals
//@desc Retrieve latest 8 product - Creation date
//@access Public

router.get("/new-arrivals", async(req,res) =>{
  try {
    const newArrivals = await Product.find().sort({createdAt: -1}).limit(8);
    res.json(newArrivals);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
})

//@route GET/api/products/:id
//@desc  Get product by ID
//@access Public
router.get('/:id', async (req, res) => {
  try {
    console.log("Requested ID:", req.params.id); // Add this
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    }else{
      console.error(error);
      res.status(500).json('Server Error' );
    }
  } catch (error) {}
});

//@route GET/api/product/similar/:id
//@desc Retreive similar product based on the current product's gender and category
//@access Public
router.get("/similar/:id", async (req,res) =>{
  const{id} = req.params;
  try {
    const product = await Product.findById(id);

    if(!product){
      return res.status(404).json({message: "Product not found"});
    }
    const similarProducts = await Product.find({
      _id:{$ne: id},
      gender: product.gender,
      category: product.category,
    }).limit(4);

    res.json(similarProducts);
  } catch (error) {
    console.log(error);
    res.status(500).send("Server error");
  }
})


module.exports = router;
  