# 🚀 Deploying Retroshop to Vercel

This guide will walk you through deploying your Retroshop application to Vercel.

## Prerequisites

✅ Your code is already committed to Git
✅ Supabase project is set up and running
✅ You have your Supabase credentials

## Step-by-Step Deployment

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in (or create an account)
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `retroshop` (or any name you prefer)
   - **Description**: "Retro gaming e-commerce store built with React and Supabase"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 2: Push Your Code to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
# Add GitHub as remote origin (replace YOUR_USERNAME and YOUR_REPO with your actual values)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Verify the remote was added
git remote -v

# Push your code to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/josewilhelm/retroshop.git
git push -u origin main
```

If you're asked for credentials, you may need to use a Personal Access Token instead of your password:
- Go to GitHub Settings → Developer settings → Personal access tokens → Generate new token
- Select "repo" scope
- Use the token as your password when prompted

### Step 3: Sign Up for Vercel

1. Go to [Vercel](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (recommended - makes deployment easier)
4. Authorize Vercel to access your GitHub account

### Step 4: Import Your Project to Vercel

1. Once logged in to Vercel, click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find **"retroshop"** (or whatever you named it) and click **"Import"**

### Step 5: Configure Your Project

Vercel will automatically detect that it's a Vite project. Configure the following:

**Project Settings:**
- **Framework Preset**: Vite (should be auto-detected)
- **Root Directory**: `./` (leave as is)
- **Build Command**: `npm run build` (should be auto-detected)
- **Output Directory**: `dist` (should be auto-detected)

**IMPORTANT - Environment Variables:**

Click **"Environment Variables"** and add these two variables:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | `https://fheemztmjujumemsyitw.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZoZWVtenRtanVqdW1lbXN5aXR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczODkzNDksImV4cCI6MjA4Mjk2NTM0OX0.vP2VGF4tb7beNJDk5jOGq9bWq_5qkmyjfjuVnacPMY8` |

To add each variable:
1. Enter the **Name** in the first field (e.g., `VITE_SUPABASE_URL`)
2. Enter the **Value** in the second field (your actual Supabase URL/key)
3. Click **"Add"**
4. Repeat for the second variable

**Note:** These are the same values from your `.env.local` file. Make sure to copy them exactly!

### Step 6: Deploy!

1. After adding the environment variables, click **"Deploy"**
2. Vercel will now:
   - Clone your repository
   - Install dependencies (`npm install`)
   - Run the build command (`npm run build`)
   - Deploy your app
3. This usually takes 1-3 minutes

### Step 7: Access Your Deployed App

Once deployment is complete:

1. You'll see a **"Congratulations"** screen with confetti 🎉
2. Click **"Visit"** to see your live site
3. Your app will be available at a URL like: `https://retroshop-xxxxx.vercel.app`

You can also find your deployment URL in the Vercel dashboard.

## Post-Deployment Steps

### Update Supabase Authentication Settings

For authentication to work on your deployed site, you need to add the Vercel URL to Supabase:

1. Go to your Supabase dashboard
2. Navigate to **Authentication** → **URL Configuration**
3. Under **Site URL**, add your Vercel URL (e.g., `https://retroshop-xxxxx.vercel.app`)
4. Under **Redirect URLs**, add:
   - `https://retroshop-xxxxx.vercel.app/**`
5. Click **"Save"**

### Test Your Deployment

Visit your deployed site and test:

1. ✅ Homepage loads with retro styling
2. ✅ Catalog page shows (might be empty if no products yet)
3. ✅ Login page works
4. ✅ Can log in with your Supabase credentials
5. ✅ Can add products (as authenticated user)
6. ✅ Products appear in catalog
7. ✅ Product detail pages work
8. ✅ Contact seller button works

### Custom Domain (Optional)

Want to use your own domain like `retroshop.com`?

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Click **"Add"**
4. Enter your domain name
5. Follow Vercel's instructions to update your DNS settings

## Automatic Deployments

Good news! Every time you push to GitHub, Vercel will automatically:
- Deploy your changes
- Run tests (if you have any)
- Update your live site

To make updates:
```bash
# Make your changes
git add .
git commit -m "Update: description of changes"
git push
```

Vercel will automatically detect the push and redeploy!

## Troubleshooting

### Build Fails

**Error: Missing environment variables**
- Make sure both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set in Vercel
- Variable names must start with `VITE_` for Vite to recognize them

**Error: Command failed with exit code 1**
- Check the build logs in Vercel dashboard
- Common issues: missing dependencies, syntax errors
- Try running `npm run build` locally first to catch errors

### Can't Login After Deployment

**Authentication fails**
- Check that you added your Vercel URL to Supabase Authentication settings
- Verify environment variables are correct in Vercel

### Products Not Showing

**Empty catalog**
- Make sure you've added products through the admin panel
- Check Supabase dashboard to verify products exist in database
- Check browser console for errors

### Styles Not Loading

**Missing Tailwind styles**
- Verify `tailwind.config.js` is committed to Git
- Check that `postcss.config.js` exists
- Rebuild the project in Vercel

## Useful Vercel Commands

View deployment logs:
```bash
# Install Vercel CLI (optional)
npm install -g vercel

# Pull environment variables locally
vercel env pull

# Deploy from CLI
vercel --prod
```

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vite Docs**: https://vitejs.dev

## Summary

Your Retroshop deployment checklist:

- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Sign up for Vercel
- [ ] Import project to Vercel
- [ ] Add environment variables
- [ ] Deploy
- [ ] Update Supabase auth settings
- [ ] Test the deployment
- [ ] Celebrate! 🎉

Your app is now live and accessible to anyone on the internet!
