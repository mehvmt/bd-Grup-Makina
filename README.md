# BD Grup Makina - Corporate Website

A professional, modern corporate website for BD Grup Makina built with HTML5, CSS3, and minimal JavaScript.

## Features

- **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- **Modern Design** - Clean, professional aesthetic with dark blue and gray color scheme
- **Fast Loading** - Optimized images and minimal JavaScript for quick page loads
- **Accessible** - Semantic HTML and proper ARIA labels for screen readers
- **Gallery with Lightbox** - Showcase 24 projects with an interactive image viewer
- **Contact Form** - Easy-to-use contact form with validation
- **Smooth Animations** - CSS-based animations for a polished user experience

## Folder Structure

- **/project-root**
-   **/assets**
-    **/gallery**          # Gallery images (gallery-01.jpg to gallery-24.jpg)
 -    **logo.svg**          # Company logo
 -    **favicon.ico**       # Website favicon
-  **/css**
 -    **style.css**         # Main stylesheet with CSS variables
-  **/js**
 -    **script.js**         # JavaScript for lightbox and interactions
-  **index.html**          # Main HTML file
-  **README.md**           # This file


## Customization Guide

### Changing Colors

All colors are defined as CSS variables in `css/style.css`. Edit these values in the `:root` section:

\`\`\`css
:root {
  --color-primary: #0A3D91;        /* Main brand color (dark blue) */
  --color-primary-dark: #08306F;   /* Darker shade for hovers */
  --color-secondary: #6B7280;      /* Secondary gray color */
  --color-background: #F3F4F6;     /* Light gray background */
  --color-white: #FFFFFF;          /* White */
  --color-text: #1F2937;           /* Main text color */
  --color-text-light: #6B7280;     /* Lighter text for subtitles */
}
\`\`\`

### Changing Text Content

1. Open `index.html` in any text editor
2. Find the section you want to edit (Hero, About, Services, Contact, etc.)
3. Update the text between the HTML tags
4. Save the file

**Example - Changing the hero title:**
\`\`\`html
<h1 class="hero-title">Your New Title Here</h1>
\`\`\`

### Replacing the Logo

1. Replace `assets/logo.jpg` with your new logo file
2. Keep the same filename (`logo.svg`) or update references in `index.html`:
   - Line in header: `<img src="assets/logo.jpg" alt="BD Grup Makina Logo">`
   - Line in footer: `<img src="assets/logo.jpg" alt="BD Grup Makina Logo" class="footer-logo">`

### Adding or Removing Gallery Images

**To add images:**
1. Place your images in the `/assets/gallery/` folder
2. Name them sequentially (e.g., `gallery-25.jpg`, `gallery-26.jpg`)
3. Add new gallery items in `index.html` within the `<div class="gallery-grid">` section:

\`\`\`html
<div class="gallery-item" data-title="Your Project Title">
  <img src="assets/gallery/gallery-25.jpg" alt="Project Description" loading="lazy">
  <div class="gallery-overlay">
    <span class="gallery-title">Your Project Title</span>
  </div>
</div>
\`\`\`

**To remove images:**
- Simply delete the corresponding `<div class="gallery-item">` block from `index.html`

### Changing Fonts

The website uses Google Fonts (Poppins for headings, Inter for body text). To change fonts:

1. Visit [Google Fonts](https://fonts.google.com/)
2. Select your desired fonts
3. Replace the font link in `index.html` (in the `<head>` section)
4. Update the CSS variables in `css/style.css`:

\`\`\`css
:root {
  --font-heading: 'YourHeadingFont', sans-serif;
  --font-body: 'YourBodyFont', sans-serif;
}
\`\`\`

### Updating Contact Information

Edit the contact details in the Contact section of `index.html`:

\`\`\`html
<a href="mailto:your-email@example.com">your-email@example.com</a>
<a href="tel:+905xxxxxxxxx">+90 5xx xxx xxxx</a>
\`\`\`

### Customizing the Google Map

Replace the `src` attribute in the iframe with your own Google Maps embed URL:

1. Go to [Google Maps](https://maps.google.com)
2. Search for your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the existing iframe in the Contact section

## Deployment

### Option 1: Upload to Web Hosting

1. Connect to your web hosting via FTP (FileZilla, Cyberduck, etc.)
2. Upload all files and folders to your `public_html` or `www` directory
3. Ensure file permissions are set correctly (644 for files, 755 for folders)
4. Visit your domain to see the live site

### Option 2: Deploy to Vercel (Free)

1. Create a free account at [Vercel](https://vercel.com)
2. Install Vercel CLI: `npm install -g vercel`
3. Navigate to your project folder in terminal
4. Run: `vercel`
5. Follow the prompts to deploy

### Option 3: Deploy to Netlify (Free)

1. Create a free account at [Netlify](https://netlify.com)
2. Drag and drop your project folder into the Netlify dashboard
3. Your site will be live in seconds

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize Images**: Use WebP format and compress images before uploading
2. **Enable Caching**: Configure your server to cache static assets
3. **Use a CDN**: Consider using a CDN for faster global delivery
4. **Minify CSS/JS**: Use tools like [CSS Minifier](https://cssminifier.com/) before deployment

## Support

For questions or issues, contact: info@bdgrupmakina.com

## License

© 2025 BD Grup Makina. All rights reserved.
