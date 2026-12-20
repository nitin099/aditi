# Dr. Deewan Cancer Clinic — Website

Website for **Dr. Aditi Deewan**, Consultant Surgical Oncologist (M.S., M.Ch.).
Built with React, Vite, Tailwind CSS and Lucide icons.

## Editing content
Almost everything (phone, email, treatments, hospitals, YouTube videos, gallery photos,
testimonials, social links) lives in **`src/data.js`**.

- **Videos:** paste the YouTube video ID (the part after `watch?v=`) into `youtubeId`.
- **Gallery:** add photos to `public/gallery/` and set `src: './gallery/your-photo.jpg'`.
- **Hospital photos:** add to `public/` and set `image` on each location.
- **Testimonials:** the current ones are placeholders — replace them with real patient feedback (with consent).
- **Appointment form:** sends the request to WhatsApp (+91 8770052841). To use an online
  booking page instead, set `appointmentUrl` in `CONTACT`.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Every push to `main` builds and publishes the site to GitHub Pages
(`.github/workflows/deploy.yml`). In the repo go to **Settings → Pages → Source: GitHub Actions** once.

### Custom domain (GoDaddy)
1. GitHub: **Settings → Pages → Custom domain** → enter `www.yourdomain.com` → Save, then tick **Enforce HTTPS** once available.
2. GoDaddy: **My Products → Domain → DNS → Manage DNS** and add:

| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| CNAME | www  | nitin099.github.io     |

Delete any existing `A @` record pointing to GoDaddy “Parked” and any old `CNAME www` record first.
