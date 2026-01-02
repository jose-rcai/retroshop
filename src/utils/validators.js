import { z } from 'zod';
import { CONSOLES, CATEGORIES, CONDITIONS, REGIONS } from './constants';

// Product form validation schema
export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(200, 'Name is too long'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000, 'Description is too long'),
  price: z.number().min(0.01, 'Price must be greater than 0').max(999999.99, 'Price is too high'),
  stock: z.number().int().min(0, 'Stock cannot be negative').max(9999, 'Stock is too high'),
  console: z.enum(CONSOLES, { errorMap: () => ({ message: 'Please select a valid console' }) }),
  category: z.enum(CATEGORIES, { errorMap: () => ({ message: 'Please select a valid category' }) }),
  condition: z.enum(CONDITIONS, { errorMap: () => ({ message: 'Please select a condition' }) }),
  in_stock: z.boolean().default(true),
  region: z.enum(REGIONS).optional().nullable(),
});

// Login form validation schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Sign up form validation schema
export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});