import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import AppError from '../utils/AppError.js';
import { loginSchema, registerSchema } from '../validators/auth.validator.js';

const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const safeUser = (userDoc) => ({
  id: userDoc._id,
  fullName: userDoc.fullName,
  email: userDoc.email,
  role: userDoc.role,
  phone: userDoc.phone,
});

export const register = asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw new AppError('Un compte existe deja avec cet email.', 409);
  }

  const user = await User.create({
    fullName: data.fullName,
    email: data.email,
    password: data.password,
    role: 'user',
    phone: data.phone,
  });

  const token = signToken({ userId: user._id, role: user.role });

  res.status(201).json({
    message: 'Inscription reussie.',
    token,
    user: safeUser(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = await User.findOne({ email: data.email }).select('+password');

  if (!user) {
    throw new AppError('Email ou mot de passe invalide.', 401);
  }

  const isPasswordValid = await bcrypt.compare(data.password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Email ou mot de passe invalide.', 401);
  }

  const token = signToken({ userId: user._id, role: user.role });
  res.json({
    message: 'Connexion reussie.',
    token,
    user: safeUser(user),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) {
    throw new AppError('Utilisateur introuvable.', 404);
  }

  res.json({ user });
});
