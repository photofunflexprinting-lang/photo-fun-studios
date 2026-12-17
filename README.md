# Photo Fun Studios — Official Website

> *"We Don't Just Click Pictures, We Create Memories of Love."*

Luxury, responsive wedding photography and cinematography portfolio website for **Photo Fun Studios**, founded by **Asif** (14+ years of experience, based in Medak, Telangana — serving Medak, Sangareddy, and all areas of Hyderabad).

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (reduced-motion accessible)
- **Icons:** Lucide React
- **Image Optimization:** Build-time WebP optimization (`sharp`) generating responsive full-resolution (`1800px`) and thumbnail (`820px`) assets

---

## 1. Install Dependencies

```bash
npm install
```

*(On Windows PowerShell if `npm` script execution is restricted, use `npm.cmd install`.)*

---

## 2. Run the Website Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production static build (output to `./out`):

```bash
npm run build
```

---

## 3. Add New Photographs

1. Place your original high-resolution photos inside `C:\Portfolio Fun Studios\photos` (or pass `PHOTOS_SOURCE_DIR` to the optimizer script) and run:
   ```bash
   npm run optimize-images
   ```
   This generates fast-loading `.webp` files in `public/images/portfolio/` and `public/images/portfolio/thumbs/`.
   *(Alternatively, place `.webp` or `.jpg` files directly into `public/images/portfolio/`.)*
2. Open `src/data/portfolio.ts` and add an entry to `portfolioPhotos`:
   ```ts
   {
     id: "unique-id",
     title: "Photo Title",
     category: "Wedding Photography", // or Candid Moments, Pre-Wedding Photography, Couple Portraits, Traditional & Heritage, Wedding Details
     series: "Collection Name",
     location: "Medak / Hyderabad",
     caption: "Short caption shown in lightbox.",
     alt: "Accessible description of the photo",
     src: "/images/portfolio/your-photo.webp",
     thumb: "/images/portfolio/thumbs/your-photo.webp",
     width: 1800,
     height: 1200,
     featuredOnHome: true, // optional: include on Home showcase
   }
   ```

---

## 4. Add New Wedding Videos

1. Upload your wedding highlight or pre-wedding film to **YouTube**.
2. Open `src/data/films.ts` and append an entry to `filmsData`:
   ```ts
   {
     id: "couple-film-slug",
     title: "Couple Names — Wedding Highlight",
     category: "Wedding Highlight",
     coupleOrSubject: "Bride & Groom",
     location: "Hyderabad, Telangana",
     youtubeId: "YOUR_YOUTUBE_VIDEO_ID",
     youtubeUrl: "https://youtu.be/YOUR_YOUTUBE_VIDEO_ID",
     description: "Brief description of the wedding film.",
   }
   ```
3. Videos render as lightweight thumbnails first and only load the YouTube embed iframe when clicked, keeping page loads fast.

---

## 5. Update Business Information

All studio details (brand name, phone/WhatsApp number, email, bio, service areas, navigation, and optional Web3Forms key) live in one file:

- `src/config/site.ts`

To enable real client testimonials later, add genuine client quotes in `src/data/testimonials.ts` and set `testimonialsPublished = true`.

To enable direct email delivery from the Booking Enquiry Form (in addition to WhatsApp & email app handoff):
1. Copy `.env.example` to `.env.local`
2. Get a free access key at [web3forms.com](https://web3forms.com) for `pfdigitals@gmail.com`
3. Set `NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here`

---

## 6. Update Social Media Links

Open `src/config/site.ts` and update the `social` object:
- `instagram`: Your Instagram profile URL
- `threads`: Your Threads profile URL
- `youtube`: Paste your official YouTube channel URL (e.g. `https://www.youtube.com/@YourChannel`)
- `facebook`: Paste your official Facebook page URL

---

## 7. Deploy to GitHub & Free Hosting

### Push to GitHub
1. Create a new repository on GitHub (e.g., `photo-fun-studios`).
2. Run:
   ```bash
   git init
   git add .
   git commit -m "Initial Photo Fun Studios website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/photo-fun-studios.git
   git push -u origin main
   ```

### Deploy Free on Cloudflare Pages (Recommended)
1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Select your GitHub repository.
3. Use these build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Click **Save and Deploy**. Any future `git push` updates the live site automatically.
5. Connect your custom domain under **Custom domains** in Cloudflare Pages.

### Alternative: Deploy Free on Vercel
1. Log in to [vercel.com](https://vercel.com) -> **Add New Project** -> Import your GitHub repository.
2. Vercel detects Next.js automatically—click **Deploy** and attach your custom domain under **Settings -> Domains**.
