# Creative Portfolio

A unique, retro-modernist portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Inspired by propaganda poster aesthetics with a warm cream/charcoal color palette and bold typography.

![Portfolio Preview](preview.png)

## ✨ Features

- **Unique Design** - Retro-modernist aesthetic with propaganda poster influences
- **Fully Responsive** - Looks great on all devices
- **Smooth Animations** - Powered by Framer Motion
- **Project Showcase** - Filterable project grid with detailed case study pages
- **Skills Section** - Animated progress bars for skill visualization
- **Contact Form** - Ready to connect with your backend or email service
- **SEO Optimized** - Meta tags and Open Graph support
- **TypeScript** - Full type safety throughout
- **Easy Customization** - All content in a single data file

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Playfair Display & Space Grotesk

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 📝 Customization

### Update Your Information

Edit `src/lib/data.ts` to customize:
- Personal information (name, email, social links)
- Projects and case studies
- Skills and expertise
- Manifesto/philosophy cards
- Gallery items

### Add Your Projects

In `src/lib/data.ts`, add new projects to the `projects` array:

```typescript
{
  id: "my-project",
  title: "My Amazing Project",
  excerpt: "Short description...",
  description: "Full description with details...",
  category: "web", // web, design, mobile, creative
  tags: ["React", "Node.js"],
  date: "January 2024",
  year: "2024",
  type: "CASE STUDY",
  accentColor: "#D4652F",
  featured: true,
  liveUrl: "https://example.com",
  githubUrl: "https://github.com/...",
}
```

### Customize Colors

Edit `tailwind.config.ts` to change the color palette:

```typescript
colors: {
  cream: { /* your cream shades */ },
  charcoal: { /* your dark shades */ },
  accent: {
    orange: '#D4652F', // primary accent
    // add more accent colors
  },
}
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── projects/
│       └── [id]/
│           └── page.tsx # Dynamic project pages
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── StatsTicker.tsx
│   │   ├── Manifesto.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Gallery.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   └── Button.tsx
│   └── ChatWidget.tsx
└── lib/
    ├── data.ts          # All portfolio content
    └── utils.ts         # Utility functions
```

## 🔧 Future Integrations

This portfolio is built to be easily extended:

### CMS Integration
- **Sanity**: Add `@sanity/client` and create schemas for projects
- **Contentful**: Use the Contentful SDK to fetch content
- **Strapi**: Connect to your Strapi backend

### Database
- Add Prisma with PostgreSQL/MongoDB for dynamic content
- Store contact form submissions

### Email Service
- **Resend**: For contact form emails
- **SendGrid**: Alternative email provider
- **Nodemailer**: Self-hosted email

### Authentication
- NextAuth.js for admin dashboard

### Analytics
- Vercel Analytics
- Google Analytics
- Plausible

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- **Netlify**: Connect your Git repo
- **Railway**: Deploy with Railway CLI
- **Docker**: Use the included Dockerfile (create one if needed)

## 📄 License

MIT License - feel free to use this for your own portfolio!

---

Made with ☕ and determination.
