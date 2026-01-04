const jwt = require('jsonwebtoken');
const User = require('../models/User');


//Middleware to protect routes
const protect = async (req, res, next) => {
    let token;
    if(
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ){
        try{
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);

            req.user = await User.findById(decoded.user.id).select('-password');
            next();
        }catch(error){
            console.error("Token verification failed:", error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }else{
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};


//Middleware to check if user is admin
const admin = (req, res, next) => {
    console.log('User Role:', req.user.role);

    if(req.user && req.user.role === 'admin'){
        next();
    }else{
        return res.status(403).json({ message: 'Not authorized as an admin' });
    }
}

module.exports = { protect, admin };
// This middleware can be used in routes to protect them, e.g.: