# 🚀 Local Supabase Setup Instructions

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (choose any name and region)
3. Wait for the project to be ready (takes 2-3 minutes)

## Step 2: Get Your Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these two values:
   - **Project URL** (e.g., `https://xyzproject.supabase.co`)
   - **anon public key** (starts with `eyJ...`)

## Step 3: Update Your Code

1. Open `/lib/supabase-local.ts`
2. Replace the placeholder values:
   ```typescript
   const supabaseUrl = 'YOUR_ACTUAL_PROJECT_URL'
   const supabaseAnonKey = 'YOUR_ACTUAL_ANON_KEY'
   ```

## Step 4: Set Up Database

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy and paste the entire contents of `/lib/database-setup.sql`
3. Click **Run** to create all the tables and setup

## Step 5: Test Your Setup

1. Change your main App import to use LocalApp:
   ```tsx
   // In your main file, replace:
   import App from './App'
   // With:
   import App from './LocalApp'
   ```

2. Start your development server and test:
   - Try registering a new citizen account
   - Check the Supabase dashboard → Authentication → Users to see your new user
   - Try logging in and out

## Step 6: Verify Database Integration

After registration, check:
1. **Authentication** → **Users** (should show your registered user)
2. **Table Editor** → **users** (should show user profile data)

## 🎯 What You Get

✅ **Real Authentication**: Secure login/logout with Supabase  
✅ **User Management**: Citizen and admin user types  
✅ **Database Integration**: User profiles stored in PostgreSQL  
✅ **Email Verification**: Built-in email confirmation  
✅ **Session Management**: Persistent login across browser refreshes  

## 🔧 Troubleshooting

**Issue**: "Invalid API key" error
**Solution**: Double-check you copied the anon key correctly from Settings → API

**Issue**: Database errors when registering
**Solution**: Make sure you ran the database setup SQL script completely

**Issue**: User profile not loading
**Solution**: Check that the trigger function was created properly in the SQL setup

## 🚀 Next Steps

Once authentication is working:
1. Replace `LocalApp` with your full `App` component
2. Update the import in `/lib/supabase.ts` to use your real credentials
3. Test issue reporting and all other features

Your authentication system is now production-ready! 🎉