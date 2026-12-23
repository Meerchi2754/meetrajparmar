# Meetraj Parmar - Portfolio Website

A modern, fully-featured portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. Features server-side rendering, dynamic project pages, dark/light theme support, and a contact form.

## 🚀 Features

- **Modern Stack**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Server-Side Rendering**: Optimal SEO with SSR and static generation
- **Dynamic Project Pages**: Each project gets its own SEO-optimized page (`/projects/[slug]`)
- **Dark/Light Theme**: Persistent theme switching with `next-themes`
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Contact Form**: Integrated with EmailJS for easy communication
- **Animations**: Smooth transitions and Vara.js handwriting effect
- **Image Optimization**: Next.js Image component with automatic WebP conversion
- **Type-Safe**: Full TypeScript support throughout the project

## 📋 Prerequisites

- Node.js 18.17.0 or later
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/Meerchi2754/meetrajparmar.git
cd meetrajparmar
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Create environment variables file:
```bash
cp .env.example .env.local
```

4. Configure EmailJS:
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create a service and template
   - Add your credentials to `.env.local`:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

## 🏃 Development

Run the development server:
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build

Build for production:
```bash
npm run build
# or
yarn build
```

Start production server:
```bash
npm start
# or
yarn start
```

## 📁 Project Structure

```
meetrajparmar/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with theme provider
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   └── projects/
│       ├── page.tsx             # Projects listing
│       └── [slug]/
│           ├── page.tsx         # Individual project page
│           └── not-found.tsx    # 404 page
├── components/
│   ├── layout/
│   │   └── Navbar.tsx           # Navigation component
│   ├── sections/                # Home page sections
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx      # Project card component
│   │   └── ProjectDetail.tsx    # Project detail layout
│   └── ui/
│       └── VaraText.tsx         # Animated text component
├── data/
│   └── projects.ts              # Projects data source
├── lib/
│   └── utils.ts                 # Utility functions
└── public/
    ├── Project Screenshots/     # Project images
    └── resume.pdf               # Your resume
```

## 🎨 Customization

### Adding New Projects

Edit `data/projects.ts` and add a new project object:

```typescript
{
  slug: 'your-project',           // URL-safe identifier
  title: 'Your Project',
  description: 'Short description',
  problem: 'Problem statement',
  role: 'Your role and contributions',
  features: ['Feature 1', 'Feature 2'],
  technologies: ['Tech1', 'Tech2'],
  imageSrc: '/Project Screenshots/your-image.png',
  imageAlt: 'Project screenshot',
  githubLink: 'https://github.com/...',
  liveLink: 'https://...',
}
```

### Updating Personal Information

1. **Navbar**: Edit `components/layout/Navbar.tsx`
2. **Hero Section**: Edit `components/sections/Hero.tsx`
3. **About Section**: Edit `components/sections/About.tsx`
4. **Contact Info**: Edit `components/sections/Contact.tsx`
5. **Metadata**: Edit `app/layout.tsx` for global SEO

### Theme Colors

Customize colors in `app/globals.css`:

```css
:root {
  --purple-primary: #667eea;
  --purple-secondary: #764ba2;
  /* Add more custom colors */
}
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

Build the static version:
```bash
npm run build
```

The output will be in `.next/` directory. Deploy it to any static hosting service.

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS Service ID | Yes (for contact form) |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS Template ID | Yes (for contact form) |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS Public Key | Yes (for contact form) |

## 🔧 Technologies Used

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Theme**: next-themes
- **Icons**: React Icons, Font Awesome
- **Animations**: Vara.js, Framer Motion
- **Email**: EmailJS
- **Deployment**: Vercel

## 📄 License

MIT License - feel free to use this project for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

Meetraj Parmar
- Email: meetrajparmar@example.com
- LinkedIn: [linkedin.com/in/meetrajparmar](https://linkedin.com/in/meetrajparmar)
- GitHub: [@Meerchi2754](https://github.com/Meerchi2754)

---

Made with ❤️ by Meetraj Parmar
