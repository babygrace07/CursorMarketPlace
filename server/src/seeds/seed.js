import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

const demoProducts = [
  {
    name: 'Téléphone Infinix Smart 8',
    description: 'Smartphone 128GB, double SIM, batterie longue durée.',
    prixFCFA: 85000,
    stock: 14,
    imageUrl:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    category: 'Téléphones',
  },
  {
    name: 'Casque Bluetooth JBL',
    description: 'Casque sans fil avec réduction de bruit légère.',
    prixFCFA: 32000,
    stock: 20,
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Audio',
  },
  {
    name: 'Chaussures Running',
    description: 'Chaussures légères pour sport et usage quotidien.',
    prixFCFA: 27000,
    stock: 30,
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Mode',
  },
  {
    name: 'Sac à dos urbain',
    description: 'Sac confortable, compartiment laptop 15 pouces.',
    prixFCFA: 18000,
    stock: 25,
    imageUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    category: 'Accessoires',
  },
  {
    name: 'Montre connectée',
    description: 'Suivi de santé, notifications et autonomie 7 jours.',
    prixFCFA: 46000,
    stock: 12,
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    category: 'Wearables',
  },
];

const seed = async () => {
  await connectDB();

  await Promise.all([Product.deleteMany({}), User.deleteMany({})]);

  const password = await bcrypt.hash('Admin@12345', 12);

  const [adminUser] = await User.create([
    {
      fullName: 'Admin CursorMarketPlace',
      email: 'admin@cursormarket.cm',
      password,
      role: 'admin',
      phone: '+237670000000',
    },
  ]);

  await Product.insertMany(demoProducts);

  console.log('✅ Seed terminé');
  console.log(`Admin demo -> email: ${adminUser.email} / mot de passe: Admin@12345`);

  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error('❌ Seed échoué:', error.message);
  await mongoose.connection.close();
  process.exit(1);
});
