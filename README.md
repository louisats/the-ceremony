# The Ceremony - Digital Wedding Invitations

A beautiful, bilingual digital wedding invitation platform for the Indonesian market. From elegant invitation websites to guest check-in, everything couples need for their special day.

## 🌟 Features

- **Beautiful Invitation Websites** - Fully customizable premium designs
- **Automated Online RSVP** - Attendance and meal preferences straight to your dashboard
- **Real-time Dashboard** - Monitor all RSVPs from your phone, anytime
- **QR Check-in** - Ushers scan QR at the door, no queues, no paper
- **Digital Gift** - GoPay, OVO, DANA, BCA directly in your invitation
- **Smart Guest Import** - Import from WhatsApp, phone contacts, or Google Contacts

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Deployment**: Vercel
- **Fonts**: Cormorant Garamond (headings), Inter (body)

## 🚀 Local Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Git
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/the-ceremony.git
   cd the-ceremony
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your actual Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   ```

4. **Set up Supabase database**

   Run the SQL schema in your Supabase SQL editor (found in the build prompt or database setup files).

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Available Routes

### Public Pages
- `/` - Marketing landing page
- `/[slug]` - Wedding invitation page (e.g., `/mia-budi`)
- `/checkin/[slug]` - Usher check-in page

### Authentication
- `/login` - Couple login
- `/signup` - Couple registration

### Dashboard (Protected)
- `/dashboard` - Overview and stats
- `/dashboard/guests` - Guest management
- `/dashboard/rsvp` - RSVP responses
- `/dashboard/checkin` - Check-in management
- `/dashboard/import` - Guest import tools
- `/dashboard/settings` - Wedding settings

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Yes |

## 🚀 Deployment

### Vercel Deployment

1. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Environment Variables**
   - In Vercel dashboard, go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

3. **Deploy**
   - Vercel will automatically deploy on every push to main branch
   - Your site will be available at `your-project.vercel.app`

### Custom Domain Setup

1. **Add Custom Domain in Vercel**
   - Go to Project Settings → Domains
   - Add your domain (e.g., `theceremony.id`)
   - Follow DNS configuration instructions

2. **HTTPS Certificate**
   - Vercel automatically provisions SSL certificates
   - HTTPS is enabled by default

### Supabase Storage Setup

1. **Create Storage Bucket**
   ```sql
   -- Run in Supabase SQL Editor
   INSERT INTO storage.buckets (id, name, public)
   VALUES ('wedding-photos', 'wedding-photos', true);
   ```

2. **Set up Storage Policies**
   ```sql
   -- Allow public read access
   CREATE POLICY "Public read access" ON storage.objects
   FOR SELECT USING (bucket_id = 'wedding-photos');

   -- Allow authenticated users to upload
   CREATE POLICY "Users can upload wedding photos" ON storage.objects
   FOR INSERT WITH CHECK (
     bucket_id = 'wedding-photos'
     AND auth.uid()::text = (storage.foldername(name))[1]
   );
   ```

## 🧪 Testing

### Pre-launch Checklist

- [ ] Marketing landing page loads correctly
- [ ] Bilingual text displays properly
- [ ] Mobile responsiveness on 375px screens
- [ ] All navigation links work
- [ ] Authentication flow (login/signup)
- [ ] Dashboard requires authentication
- [ ] Wedding invitation page renders with sample data
- [ ] RSVP form submits successfully
- [ ] QR check-in page accessible without login
- [ ] All dashboard pages load without errors
- [ ] Export functionality works
- [ ] Guest import features functional
- [ ] Settings save correctly
- [ ] HTTPS enabled on production
- [ ] Custom domain configured
- [ ] Supabase storage bucket created

### End-to-End User Flow Test

1. **Marketing → Signup**
   - Visit landing page
   - Click "Get Started"
   - Complete signup form
   - Verify email if required

2. **Dashboard Setup**
   - Login to dashboard
   - Fill wedding details in settings
   - Upload photos
   - Add guest list

3. **Invitation Testing**
   - Visit wedding URL (e.g., `/wedding-slug`)
   - Test RSVP form submission
   - Verify data appears in dashboard

4. **Check-in Testing**
   - Visit check-in URL (e.g., `/checkin/wedding-slug`)
   - Test QR scanning (if implemented)
   - Verify check-ins appear in dashboard

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

© 2026 The Ceremony. All rights reserved.

## 📞 Support

For support, contact us via WhatsApp or email as configured in the application.

---

*Built with ❤️ for Indonesian couples*
