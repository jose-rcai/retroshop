# Quick Deploy Commands

## After creating your GitHub repository, run these:

```bash
# Add your GitHub repository as remote (REPLACE with your actual URL!)
git remote add origin https://github.com/YOUR_USERNAME/retroshop.git

# Verify it was added
git remote -v

# Push your code to GitHub
git push -u origin main
```

## Example (replace with YOUR username):
```bash
git remote add origin https://github.com/josewilhelm/retroshop.git
git push -u origin main
```

## Then go to Vercel:

1. Visit: https://vercel.com
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your repository
5. Add these environment variables:
   - `VITE_SUPABASE_URL` = `https://fheemztmjujumemsyitw.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZoZWVtenRtanVqdW1lbXN5aXR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczODkzNDksImV4cCI6MjA4Mjk2NTM0OX0.vP2VGF4tb7beNJDk5jOGq9bWq_5qkmyjfjuVnacPMY8`
6. Click "Deploy"
7. Wait 2-3 minutes
8. Done! 🎉

## After Deployment:

Update Supabase with your Vercel URL:
1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Add your Vercel URL to Site URL and Redirect URLs
3. Save

That's it! Your app is live!
