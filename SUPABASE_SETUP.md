# Supabase Setup Guide for Retroshop

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "New Project"
3. Sign in (or create an account if you don't have one)
4. Create a new organization (if needed)
5. Click "New Project" and fill in:
   - **Project Name**: `retroshop` (or any name you prefer)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
6. Click "Create new project" and wait for it to finish setting up (takes 1-2 minutes)

## Step 2: Get Your API Credentials

1. In your Supabase project dashboard, click on the **Settings** icon (gear) in the left sidebar
2. Go to **API** section
3. Find and copy these two values:
   - **Project URL** (under "Project URL")
   - **anon/public key** (under "Project API keys")

## Step 3: Create .env.local File

1. In your project root directory (`/Users/josewilhelm/Documents/work/vibes/`), create a file named `.env.local`
2. Add your credentials:

```
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace `your_project_url_here` and `your_anon_key_here` with the values you copied in Step 2.

**Example:**
```
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 4: Create the Products Table

1. In your Supabase dashboard, go to the **SQL Editor** (database icon in left sidebar)
2. Click "New Query"
3. Paste the following SQL:

```sql
-- Create products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,

  -- User ownership
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Product details
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER DEFAULT 0,

  -- Categorization
  console TEXT NOT NULL CHECK (console IN ('NES', 'SNES', 'N64', 'GBC', 'GBA')),
  category TEXT NOT NULL CHECK (category IN ('Console', 'Game', 'Accessory')),

  -- Condition and availability
  condition TEXT NOT NULL CHECK (condition IN ('New', 'Like New', 'Good', 'Fair', 'For Parts')),
  in_stock BOOLEAN DEFAULT true,

  -- Region
  region TEXT -- 'NTSC', 'PAL', 'NTSC-J'
);

-- Create indexes for better performance
CREATE INDEX products_user_id_idx ON products(user_id);
CREATE INDEX products_console_idx ON products(console);
CREATE INDEX products_category_idx ON products(category);
CREATE INDEX products_in_stock_idx ON products(in_stock);
CREATE INDEX products_created_at_idx ON products(created_at DESC);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read products
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (true);

-- Policy: Authenticated users can insert their own products
CREATE POLICY "Users can insert their own products"
  ON products FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can only update their own products
CREATE POLICY "Users can update their own products"
  ON products FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can only delete their own products
CREATE POLICY "Users can delete their own products"
  ON products FOR DELETE
  USING (auth.uid() = user_id);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to call the function
CREATE TRIGGER update_products_updated_at
    BEFORE UPDATE ON products
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

4. Click **Run** (or press Ctrl/Cmd + Enter) to execute the SQL
5. You should see "Success. No rows returned" - this is correct!

## Step 5: Enable Authentication

1. Go to **Authentication** > **Providers** in your Supabase dashboard
2. Make sure **Email** is enabled (it should be enabled by default)
3. Scroll down to **Auth Settings**:
   - You can disable "Enable email confirmations" for development (easier testing)
   - Make sure "Enable email signups" is ON

## Step 6: Create an Admin User

1. Go to **Authentication** > **Users**
2. Click "Add user" button (top right)
3. Choose "Create new user"
4. Enter:
   - **Email**: Your admin email (e.g., admin@retroshop.com)
   - **Password**: A strong password (remember this!)
   - **Auto Confirm User**: ✅ Check this box (especially if you disabled email confirmations)
5. Click "Create user"

**Save these credentials - you'll use them to log into the admin panel!**

## Step 7: Verify Setup

Let's verify everything is working:

1. Go to **Table Editor** in the left sidebar
2. You should see the `products` table listed
3. Click on it - it should be empty (no rows yet)
4. Go to **Authentication** > **Users**
5. You should see your admin user listed

## Step 8: Test Your Connection

After completing these steps:
1. Make sure your `.env.local` file is saved
2. Restart your development server:
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```
3. The application should now connect to Supabase!

## Troubleshooting

### ❌ Error: "Invalid API key"
- Double-check that you copied the **anon/public** key, NOT the **service_role** key
- The anon key is usually very long (starts with `eyJ...`)
- Make sure there are no extra spaces in your `.env.local` file
- File should be named exactly `.env.local` (with the dot at the beginning)

### ❌ Error: "Failed to fetch"
- Check that your Supabase project is not paused (free tier pauses after inactivity)
- Verify the Project URL is correct (should end with `.supabase.co`)
- Check your internet connection

### ❌ Products table error
- Make sure you ran the ENTIRE SQL query (all the way to the end)
- Check the SQL Editor for any error messages in red
- If there's an error, you can drop the table and try again:
  ```sql
  DROP TABLE IF EXISTS products CASCADE;
  ```
  Then run the create table SQL again

### ❌ Can't login to admin panel
- Make sure you created a user in Step 6
- Verify you checked "Auto Confirm User"
- Check that email authentication is enabled
- Try the exact email and password you set up

### ⚠️ Environment variables not loading
- Make sure you restart the dev server after creating `.env.local`
- File must be in the root directory (same level as `package.json`)
- File must start with a dot: `.env.local`

## Security Notes

- ✅ `.env.local` is automatically ignored by git (already in `.gitignore`)
- ✅ The `anon` key is safe to use in client-side code
- ✅ Row Level Security (RLS) ensures users can only edit/delete their own products
- ✅ Anyone can view products (public catalog)
- ✅ Each product is tied to the user who created it via `user_id`
- ❌ **NEVER** commit your `.env.local` file to version control
- ❌ **NEVER** use the `service_role` key in client-side code

## What's Next?

Once you've completed these steps:
1. ✅ Your Supabase backend is ready
2. ✅ Your database schema is set up with user ownership
3. ✅ You have an admin user to log in
4. ✅ Your `.env.local` file has the credentials

I'll continue building the frontend application that connects to this Supabase backend!

## Quick Reference

**Your Supabase Project:**
- URL: `https://[YOUR-PROJECT].supabase.co`
- Dashboard: `https://supabase.com/dashboard/project/[YOUR-PROJECT]`

**Admin Credentials:**
- Email: (the email you set in Step 6)
- Password: (the password you set in Step 6)

**Environment File Location:**
- `/Users/josewilhelm/Documents/work/vibes/.env.local`

**Product Ownership:**
- Each product is tied to the user who created it
- Users can only edit or delete their own products
- All users can view all products

Need help? Check the Supabase documentation: https://supabase.com/docs
