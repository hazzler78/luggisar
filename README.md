# Luggisar Creator Website

A colorful, mobile-first creator website built with Next.js, TypeScript, and Tailwind CSS, featuring adorable 3D cartoon characters called "Luggisar" in a Pixar-inspired design.

## 🌟 Features

### Design & Branding
- **Pixar-inspired playful style** with big rounded shapes, glossy gradients, and soft shadows
- **Bright, colorful theme** with gradients: primary (#7C3AED → #06B6D4), accent (#F59E0B), surface (#0B1020)
- **Automatic dark mode toggle** with `class` strategy, persists via localStorage
- **Rounded-2xl corners**, soft shadows, glass effects on cards, dynamic hover states

### Core Functionality
- **YouTube videos hub** with featured videos on homepage
- **Social media integration** (TikTok, Instagram) with lazy-loaded embeds
- **Newsletter subscription** with GDPR-compliant double opt-in
- **Language support** EN ↔ SV with `next-intl`
- **Community features** (Discord, Telegram, Reddit integration)
- **Merchandise store** with product showcase and filtering

### Pages & Routes
- `/` - Homepage with hero, character showcase, featured videos, social highlights, testimonials
- `/videos` - Searchable video gallery with filters and playlist organization
- `/characters` - Character profiles with detailed backstories and personality traits
- `/blog` - MDX-powered blog posts (guides, behind-the-scenes, updates)
- `/community` - Community platforms, fan content showcase, events
- `/store` - Merchandise and affiliate products with filtering and search
- `/press` - Media kit, brand assets, press contact information
- `/events` - Live stream schedule and event calendar
- `/about` - Project story, team information, mission statement
- `/contact` - Contact form with spam protection

### Technical Features
- **SEO optimized** with Open Graph, Twitter cards, sitemap.xml, robots.txt
- **Performance optimized** with lazy loading, image optimization
- **Accessibility compliant** (AA standards)
- **Mobile-first responsive design**
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Next.js App Router** for modern React development

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd luggisar-creator-site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎨 Design System

### Color Palette
- **Primary**: Purple to Cyan gradient (#7C3AED → #06B6D4)
- **Secondary**: Amber to Red gradient (#F59E0B → #EF4444)
- **Surface**: Dark blue (#0B1020) for dark mode backgrounds
- **Accent**: Orange (#F59E0B) for highlights and CTAs

### Typography
- **Font**: Inter (Google Fonts)
- **Display**: Bold, large headings with gradient text
- **Body**: Clean, readable text with proper contrast

### Components
- **Glass effects** with backdrop blur and transparency
- **Hover animations** with scale, glow, and lift effects
- **Gradient backgrounds** for visual interest
- **Rounded corners** (rounded-2xl, rounded-3xl) for modern look

## 🌐 Internationalization

The site supports English (EN) and Swedish (SV) languages using `next-intl`:

- Translation files in `locales/en.json` and `locales/sv.json`
- Language toggle in header
- SEO-friendly with `hreflang` attributes
- Default language: English

## 📧 Newsletter Integration

The newsletter system supports multiple providers:

- **Resend** (recommended)
- **Mailchimp**
- **Custom API integration**

Configure your provider in the environment variables:
```env
RESEND_API_KEY=your_resend_key
RESEND_AUDIENCE_ID=your_audience_id

# OR

MAILCHIMP_API_KEY=your_mailchimp_key
MAILCHIMP_SERVER_PREFIX=your_server_prefix
MAILCHIMP_LIST_ID=your_list_id
```

## 🛍️ Store Integration

The store is designed to integrate with:

- **Shopify** (recommended)
- **Printful** for merchandise
- **Custom e-commerce solutions**

## 📱 Social Media Integration

- **YouTube**: Embedded videos with lazy loading
- **TikTok**: TikTok embed widgets
- **Instagram**: oEmbed API integration
- **Social proof**: Follower counts and engagement metrics

## 🔧 Customization

### Adding New Characters
1. Update the characters array in `/src/app/[locale]/characters/page.tsx`
2. Add character assets to the public folder
3. Update translations if needed

### Adding New Pages
1. Create new route in `/src/app/[locale]/`
2. Add navigation link in `/src/components/header.tsx`
3. Update sitemap in `/src/app/sitemap.xml/route.ts`

### Styling Customization
- Modify `tailwind.config.js` for brand colors and design tokens
- Update `src/app/globals.css` for global styles
- Customize component styles in individual component files

## 📊 Analytics & SEO

### Analytics (Optional)
- **Vercel Analytics** (built-in)
- **Plausible** (privacy-focused)
- **Google Analytics** (if needed)

### SEO Features
- **Open Graph** images auto-generated via `/api/og`
- **Twitter Cards** for social sharing
- **Structured data** for rich snippets
- **Sitemap.xml** and **robots.txt** automatically generated

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms
The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email hello@luggisar.com or join our community:
- Discord: [discord.gg/luggisar](https://discord.gg/luggisar)
- Telegram: [t.me/luggisar](https://t.me/luggisar)
- Reddit: [reddit.com/r/luggisar](https://reddit.com/r/luggisar)

---

Made with ❤️ by the Luggisar team
