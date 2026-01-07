const jwt = require('jsonwebtoken');

const protectAdmin = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Verify token role is admin and matches admin email
            if (decoded.role === 'admin' && decoded.email === 'pushkarj32@gmail.com') {
                req.user = decoded;
                next();
            } else {
                res.status(401).json({ message: 'Not authorized, admin only' });
            }
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protectAdmin };
