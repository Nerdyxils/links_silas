# Silas Abiodun - Links Page

A beautifully styled, mobile-first links page for `links.silasabiodun.com` featuring a dark modern UI with subtle animations and premium design.

## ✨ Features

- **Mobile-First Design**: Optimized for all screen sizes with responsive breakpoints
- **Dark Modern UI**: Elegant dark theme with gradient backgrounds
- **Smooth Animations**: Subtle fade-in animations and hover effects
- **Clean Typography**: Uses Inter and Poppins fonts for modern readability
- **Accessible Design**: Proper focus states and semantic HTML
- **Performance Optimized**: Lightweight with no heavy assets

## 🎨 Design Elements

- **Background**: `linear-gradient(135deg, #0f0f23, #1a1a2e, #16213e)`
- **Accent Gradient**: `linear-gradient(135deg, #ef2d56, #d91f4a)`
- **Typography**: Inter (body) and Poppins (headings)
- **Cards**: Glassmorphism effect with backdrop blur
- **Animations**: Staggered fade-in animations

## 🚀 Tech Stack

- **React 18** with Vite for fast development
- **CSS3** with modern features (backdrop-filter, gradients)
- **Responsive Design** with mobile-first approach
- **No Backend Required** - Static exportable

## 📱 Mobile Optimization

- Touch-friendly button sizes
- Optimized typography scaling
- Proper spacing for mobile interaction
- Smooth scrolling and animations

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

This project can be deployed to any static hosting service:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Push dist/ contents to gh-pages branch
```

## 🎯 Links Included

- **Newsletter**: Unfiltered Newsletter
- **Main Website**: About Silas
- **Social Media**: X (Twitter), Instagram, LinkedIn, GitHub
- **Projects**: SmartLaunch & Other Projects
- **Coming Soon**: Match Point, AI Blog Generator

## 🔧 Customization

### Adding New Links
Edit the `links` object in `src/App.jsx`:

```javascript
const links = {
  newSection: {
    title: "🔗 New Section",
    items: [
      {
        name: "Link Name",
        url: "https://example.com",
        description: "Link description"
      }
    ]
  }
};
```

### Styling Changes
- Main colors and gradients: `src/App.css`
- Global styles: `src/index.css`
- Logo: `public/logo.svg`

## 📄 License

Built with ❤️ by Silas Abiodun

---

**Live at**: [links.silasabiodun.com](https://links.silasabiodun.com)
