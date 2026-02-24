import jwt from 'jsonwebtoken';

/**
 * Generate a JWT token and optionally set it as an HTTP-only cookie.
 * @param {Object} res - Express response object
 * @param {string} userId - The user's MongoDB _id
 * @returns {string} The generated JWT token
 */
const generateToken = (res, userId) => {
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d',
    });

    // Set JWT as HTTP-Only cookie
    res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return token;
};

export default generateToken;
