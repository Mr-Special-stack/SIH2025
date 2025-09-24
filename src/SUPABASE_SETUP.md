# CivicReport - Supabase Setup Guide

## 1. Setup Your Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key from the project settings
3. Add these to your environment variables (in your deployment platform):
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

## 2. Run Database Setup

1. Go to the SQL Editor in your Supabase dashboard
2. Copy and paste the entire contents of `/lib/database-setup.sql`
3. Run the SQL to create all tables, policies, and functions

## 3. Configure Storage

In your Supabase dashboard:
1. Go to Storage
2. The buckets `issue-photos` and `voice-notes` should already be created by the SQL setup
3. Verify they are set to public access

## 4. Test the Application

1. Try registering a new user (both citizen and admin)
2. Create some test issues as a citizen
3. Log in as an admin to manage issues

## 5. Demo Credentials

The application includes demo credentials for testing:
- **Citizen**: citizen@demo.com / demo123
- **Admin**: admin@demo.com / admin123

Note: These will only work after you create actual users in Supabase with these credentials.

## 6. Creating Your First Admin User

After setting up the database:
1. Register a new user through the app with your admin email
2. In Supabase dashboard, go to Authentication > Users
3. Find your user and note their UUID
4. Go to SQL Editor and run:
   ```sql
   UPDATE public.users SET user_type = 'admin' WHERE email = 'your_admin_email@example.com';
   ```

## Features Now Available

✅ **Real Authentication**: Secure login/logout with Supabase Auth
✅ **Data Persistence**: All issues stored in PostgreSQL database  
✅ **File Upload**: Photos uploaded to Supabase Storage
✅ **Real-time Updates**: Live notifications when issues are updated
✅ **Row Level Security**: Users can only see their own reports
✅ **Admin Management**: Admins can view and manage all issues
✅ **User Profiles**: Complete user management system

## Next Steps

- Customize the database schema for your specific needs
- Add email notifications using Supabase Edge Functions
- Implement SMS notifications for OTP verification
- Add geospatial queries for location-based issue filtering
- Set up automated backup and monitoring