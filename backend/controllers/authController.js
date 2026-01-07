const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate JWT
const generateToken = (id, email, role) => {
    return jwt.sign({ id, email, role }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

const adminCredentials = {
    email: 'pushkarj32@gmail.com',
    password: 'Jiya/18',
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        email,
        password,
        role: 'user', // only user accounts from UI
    });

    if (user) {
        res.status(201).json({
            message: 'User registered successfully',
            token: generateToken(user._id, user.email, user.role),
            user: {
                id: user._id,
                email: user.email,
                role: user.role,
            },
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Check for Hard-coded Admin
    if (email === adminCredentials.email && password === adminCredentials.password) {
        return res.json({
            message: 'Login successful',
            token: generateToken('admin_id_hardcoded', email, 'admin'),
            user: {
                id: 'admin_id_hardcoded',
                email: email,
                role: 'admin',
            },
        });
    }

    // Normal login
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            message: 'Login successful',
            token: generateToken(user._id, user.email, user.role),
            user: {
                id: user._id,
                email: user.email,
                role: user.role,
            },
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

module.exports = {
    registerUser,
    loginUser,
};
