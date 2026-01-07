const jwt = require('jsonwebtoken');
const admin = require('firebase-admin');

// Note: In an actual production app, you would initialize admin with a service account:
// admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
// For now, we initialize with project ID (needs GOOGLE_APPLICATION_CREDENTIALS set or similar)
// Or we can just use the jsonwebtoken to verify if we shared the secret, but Firebase doesn't.
if (admin.apps.length === 0) {
    admin.initializeApp({
        projectId: "justbyjiya-auth" // Match the frontend config
    });
}

const auth = async (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        // First try to verify as Firebase token
        try {
            const decodedToken = await admin.auth().verifyIdToken(token);
            // Link to our local user by email (or create if not exists, but for cart let's assume exists)
            const User = require('../models/User');
            let user = await User.findOne({ email: decodedToken.email });

            if (!user) {
                // Auto-create user record if it doesn't exist in our DB but exists in Firebase
                user = new User({
                    username: decodedToken.name || decodedToken.email.split('@')[0],
                    email: decodedToken.email,
                    password: 'firebase-authenticated', // Dummy password
                    role: decodedToken.email === 'pushkarj32@gmail.com' ? 'admin' : 'user'
                });
                await user.save();
            }

            req.user = { id: user._id, email: user.email, role: user.role };
            return next();
        } catch (firebaseError) {
            // If not a valid Firebase token, try our local JWT secret as fallback
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
        }
    } catch (error) {
        console.error('Auth Error:', error.message);
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = auth;
