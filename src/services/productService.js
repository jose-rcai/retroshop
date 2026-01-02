import { supabase } from './supabase';

// Get all products with optional filters
export const getProducts = async (filters = {}) => {
  let query = supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  // Apply console filter
  if (filters.consoles && filters.consoles.length > 0) {
    query = query.in('console', filters.consoles);
  }

  // Apply category filter
  if (filters.categories && filters.categories.length > 0) {
    query = query.in('category', filters.categories);
  }

  // Apply search filter
  if (filters.search) {
    query = query.or(
      `name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
    );
  }

  // Apply in_stock filter
  if (filters.inStockOnly) {
    query = query.eq('in_stock', true);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data;
};

// Get single product by ID
export const getProductById = async (id) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
};

// Create new product
export const createProduct = async (productData) => {
  // Get current user
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;
  if (!user) throw new Error('You must be logged in to create a product');

  // Add user_id to product data
  const dataWithUser = {
    ...productData,
    user_id: user.id,
  };

  const { data, error } = await supabase
    .from('products')
    .insert([dataWithUser])
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Update existing product
export const updateProduct = async (id, productData) => {
  const { data, error } = await supabase
    .from('products')
    .update(productData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Delete product
export const deleteProduct = async (id) => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// Get products by current user
export const getUserProducts = async () => {
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;
  if (!user) throw new Error('You must be logged in');

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};
