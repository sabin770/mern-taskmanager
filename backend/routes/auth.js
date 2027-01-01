const express = require('express');
const multer = require('multer');
const streamifier = require('streamifier');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

// Accept one image file in memory (not written to disk), capped at 5MB
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  },
});

// Helper to send validation errors
const validate = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }
  return null;
};

// Shape the fields we ever send back about a user
const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatarUrl: user.avatarUrl || null,
  createdAt: user.createdAt,
});

// Upload a buffer to Cloudinary via a stream (no temp file on disk)
const uploadBufferToCloudinary = (buffer, userId) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'taskflow/avatars',
        public_id: `user-${userId}`,
        overwrite: true,
        resource_type: 'image',
        transformation: [{ width: 300, height: 300, crop: 'fill', gravity: 'face' }],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

// @route  POST /api/auth/register
// @desc   Register a new user
// @access Public
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  async (req, res, next) => {
    const validationError = validate(req, res);
    if (validationError) return;

    try {
      const { name, email, password } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }

      const user = await User.create({ name, email, password });
      const token = user.generateToken();

      res.status(201).json({ success: true, token, user: publicUser(user) });
    } catch (error) {
      next(error);
    }
  }
);

// @route  POST /api/auth/login
// @desc   Login user
// @access Public
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res, next) => {
    const validationError = validate(req, res);
    if (validationError) return;

    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }

      const token = user.generateToken();

      res.json({ success: true, token, user: publicUser(user) });
    } catch (error) {
      next(error);
    }
  }
);

// @route  GET /api/auth/me
// @desc   Get current logged-in user
// @access Private
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
});

// @route  PUT /api/auth/profile
// @desc   Update name and/or email
// @access Private
router.put(
  '/profile',
  protect,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
  ],
  async (req, res, next) => {
    const validationError = validate(req, res);
    if (validationError) return;

    try {
      const { name, email } = req.body;
      const normalizedEmail = email.toLowerCase();

      if (normalizedEmail !== req.user.email) {
        const taken = await User.findOne({ email: normalizedEmail });
        if (taken) {
          return res.status(400).json({ success: false, message: 'That email is already in use' });
        }
      }

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { name, email: normalizedEmail },
        { new: true, runValidators: true }
      );
      res.json({ success: true, user: publicUser(user) });
    } catch (error) {
      next(error);
    }
  }
);

// @route  PUT /api/auth/password
// @desc   Change password (requires current password)
// @access Private
router.put(
  '/password',
  protect,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters'),
  ],
  async (req, res, next) => {
    const validationError = validate(req, res);
    if (validationError) return;

    try {
      const { currentPassword, newPassword } = req.body;

      const user = await User.findById(req.user._id).select('+password');
      const isMatch = await user.matchPassword(currentPassword);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect' });
      }

      user.password = newPassword; // pre-save hook hashes it
      await user.save();

      res.json({ success: true, message: 'Password updated' });
    } catch (error) {
      next(error);
    }
  }
);

// @route  POST /api/auth/avatar
// @desc   Upload/replace profile picture
// @access Private
router.post('/avatar', protect, (req, res, next) => {
  upload.single('avatar')(req, res, async (err) => {
    if (err) {
      // multer errors (wrong type, too large) land here, not in the outer catch
      return res.status(400).json({ success: false, message: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file was provided' });
    }

    try {
      const result = await uploadBufferToCloudinary(req.file.buffer, req.user._id);

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { avatarUrl: result.secure_url, avatarPublicId: result.public_id },
        { new: true }
      );

      res.json({ success: true, user: publicUser(user) });
    } catch (error) {
      next(error);
    }
  });
});

module.exports = router;
