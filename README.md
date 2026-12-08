# Nishant Sah - Portfolio Website

A clean, professional, production-ready personal portfolio website for Nishant Sah, a student developer from Janakpur, Nepal. Built with HTML5, CSS3, and vanilla JavaScript - no frameworks or build tools.

## Features

- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Clean & Minimal** - Premium, developer-focused aesthetic
- **SEO Optimized** - Meta tags, structured data, sitemap, robots.txt
- **Accessible** - Semantic HTML, ARIA labels, keyboard navigation, reduced motion support
- **Fast & Lightweight** - No external dependencies, minimal JavaScript
- **Project Showcase** - Featured projects with detailed case studies
- **Mobile Navigation** - Accessible hamburger menu

## Project Structure

```
/
├── index.html          # Homepage
├── about.html          # About page
├── projects.html       # Projects gallery with case studies
├── contact.html        # Contact page
├── 404.html           # Custom 404 page
├── robots.txt          # Search engine crawling instructions
├── sitemap.xml         # Site map for SEO
├── manifest.webmanifest # PWA manifest
├── assets/
│   ├── images/         # Project screenshots and images
│   ├── icons/          # Icons and favicons
│   └── fonts/          # Custom fonts (if used)
├── css/
│   ├── styles.css      # Main styles and design system
│   ├── responsive.css  # Responsive design
│   └── animations.css  # Animations and transitions
└── js/
    ├── main.js         # Main JavaScript (footer year)
    ├── navigation.js   # Mobile navigation
    ├── projects.js     # Project filtering
    └── interactions.js # Form validation
```

## Local Development

1. Clone or download this repository
2. Open `index.html` in your browser, or use a local server
3. For local server (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   # Using Node.js
   npx serve .
   ```

## Deployment

### Cloudflare Pages (Recommended - Free)

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your repository
4. Build settings: Leave empty (static site, no build command)
5. Output directory: `/` (root)
6. Deploy

### GitHub Pages

1. Push code to a GitHub repository
2. Go to Settings > Pages
3. Source: Deploy from a branch
4. Branch: `main` / `master`, folder: `/ (root)`
5. Save

## Customization Guide

### Update Contact Information
1. Edit `contact.html` - Add your email address and GitHub URL
2. Update `index.html` and `footer` sections with your actual links

### Add Project Screenshots
1. Add images to `assets/images/`
2. Update project cards in `index.html` and `projects.html`
3. Use descriptive filenames like `smart-bus-dashboard.webp`

### Update Social Links
1. Edit footer sections in all HTML files
2. Replace placeholder GitHub URL with your actual profile

### Update Domain for SEO
1. Replace all instances of `https://nishantsah.com/` with your actual domain
2. Update `robots.txt` and `sitemap.xml`
3. Update canonical URLs in all HTML files
4. Update Open Graph URLs

### Add a New Project
1. Add project data to `projects.html`:
   - Add to the projects grid with appropriate `data-category`
   - Create a detailed case study section
2. Optionally add to homepage featured projects
3. Update filters if needed

## Google Search Console Setup

1. Deploy your site to a live URL
2. Go to [Google Search Console](https://search.google.com/search-console)
3. Add your property (domain or URL prefix)
4. Verify ownership (HTML file upload, DNS, or meta tag)
5. Submit sitemap: `https://yourdomain.com/sitemap.xml`
6. Use URL Inspection tool to request indexing for important pages

## Notes

- **No Backend**: Contact form shows validation only - no messages are sent
- **Placeholders**: Some project details, URLs, and images are marked as placeholders to be updated
- **Honest Representation**: The site accurately reflects student status without inventing credentials
- **Performance**: Optimized for speed with minimal resources
- **Accessibility**: Follows WCAG guidelines where practical

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.
