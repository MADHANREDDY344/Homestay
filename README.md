# 🌿 Kiranya Homestay - Multi-Page Website

## Overview
A beautiful, modern, multi-page website for Kiranya Homestay featuring stunning animations, smooth transitions, responsive design, and interactive elements.

## ✨ Features

### 🎨 Design & Animations
- **Beautiful Hero Slider** with auto-advance, manual controls, and Ken Burns effect
- **Smooth Page Transitions** with fade, slide, and zoom animations
- **Hover Effects** on cards, buttons, images, and icons
- **Keyframe Animations** for backgrounds, icons, and overlays
- **Parallax Effects** for depth and visual interest
- **Custom Cursor** effects (on desktop)
- **Back to Top** button with smooth scroll

### 📱 Responsive Design
- Fully responsive layout for all devices
- Mobile-friendly navigation with hamburger menu
- Touch-enabled slider with swipe support
- Optimized images for all screen sizes

### 📄 Pages Included
1. **Home** - Hero slider, quick features, welcome section, CTA
2. **About** - Story, values, location benefits, team
3. **Amenities** - All facilities with beautiful icons
4. **Gallery** - Masonry grid layout with image overlays
5. **Nearby Places** - Tourist attractions with images
6. **Contact** - Contact form, details, and Google Maps

### 🎯 Interactive Elements
- **Booking Modal** - Popup form for reservations
- **Scroll Animations** - Content reveals on scroll (AOS-style)
- **Counter Animations** - Animated statistics
- **Lazy Loading** - Images load as you scroll
- **Form Validation** - Client-side validation
- **Smooth Scrolling** - For all anchor links

## 📁 File Structure

```
website/
├── index.html              # Home page
├── about.html              # About page
├── amenities.html          # Amenities page
├── gallery.html            # Gallery page
├── places.html             # Nearby places page
├── contact.html            # Contact page
├── css/
│   ├── style.css          # Main stylesheet
│   ├── about.css          # About page styles
│   └── pages.css          # Amenities, Gallery, Places, Contact styles
├── js/
│   └── main.js            # All JavaScript functionality
└── images/                 # All images
    ├── logo.png
    ├── 1.jpg, 2.jpg, 3.jpg, 4.jpg
    └── [all other images]
```

## 🚀 How to Use

### Quick Start
1. **Extract** all files maintaining the folder structure
2. **Open** `index.html` in any modern web browser
3. **Navigate** through pages using the menu

### For Web Hosting
1. Upload all files to your web server
2. Ensure folder structure is maintained
3. Access via your domain name

### Customization

#### Changing Colors
Edit `css/style.css` and modify the CSS variables:
```css
:root {
  --primary-color: #2c5f2d;      /* Main green */
  --secondary-color: #97bc62;    /* Light green */
  --accent-color: #ff6b35;       /* Orange accent */
  /* ... etc */
}
```

#### Adding/Removing Images
- Place images in the `images/` folder
- Update image src in HTML files
- Recommended image sizes:
  - Hero slider: 1920x1080px
  - Gallery: 800x600px minimum
  - Thumbnails: 400x300px

#### Modifying Contact Information
Edit the contact details in:
- All HTML files (footer section)
- `contact.html` (contact section)
- Update phone numbers, address, email

#### Google Maps
Replace the map embed code in `contact.html` with your own Google Maps embed:
1. Go to Google Maps
2. Search for your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace in contact.html

## 🎨 Animations & Effects

### Hero Slider
- **Auto-advance** every 5 seconds
- **Ken Burns effect** (slow zoom)
- **Swipe support** on mobile
- **Pause on hover**
- **Manual controls** (prev/next buttons, dots)

### Scroll Animations
Elements animate when scrolling into view:
- `data-aos="fade-up"` - Fade and slide up
- `data-aos="fade-left"` - Fade and slide from left
- `data-aos="fade-right"` - Fade and slide from right
- `data-aos="zoom-in"` - Zoom in effect
- `data-aos-delay="100"` - Delay animation by 100ms

### Hover Effects
- **Cards** - Lift up and glow
- **Images** - Scale and overlay
- **Buttons** - Shine effect and transform
- **Icons** - Rotate and color change

## 📞 Contact Information

**Kiranya Homestay**
- 📍 Veeralankapalli, Gokavaram Mandal, East Godavari, AP 533286
- 📱 +91-99668 81859
- 📱 +91-94925 71985
- 🌐 35 km from Rajahmundry

## 🛠 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling, animations, grid, flexbox
- **JavaScript** - Vanilla JS (no frameworks)
- **Google Fonts** - Playfair Display & Poppins
- **SVG Icons** - Scalable vector graphics

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance
- Optimized images
- Lazy loading
- Minimal JavaScript
- CSS animations (GPU accelerated)
- No external dependencies

## 💡 Tips

1. **Images**: Use compressed images for faster loading
2. **Testing**: Test on mobile devices for best experience
3. **Customization**: All colors and spacing use CSS variables
4. **SEO**: Add meta descriptions and keywords to each page
5. **Analytics**: Add Google Analytics code before `</body>` tag

## 🎯 Key Features Summary

✅ 6 fully functional pages
✅ Beautiful hero slider with multiple effects
✅ Responsive navigation with mobile menu
✅ Smooth scroll animations throughout
✅ Interactive booking modal
✅ Google Maps integration
✅ Contact form with validation
✅ Gallery with masonry layout
✅ SEO-friendly structure
✅ Fast loading and optimized
✅ Cross-browser compatible
✅ Touch-enabled for mobile
✅ Professional design
✅ Easy to customize

## 📝 Notes

- All animations use CSS for better performance
- JavaScript is kept minimal and efficient
- Images are properly optimized
- All links to nearby places use Google Maps
- Contact form requires backend integration for email
- WhatsApp links are included for direct contact

## 🚀 Future Enhancements (Optional)

- Add blog section
- Implement online booking system
- Add language switcher (English/Telugu)
- Customer testimonials slider
- Photo gallery with lightbox
- Weather widget
- Live chat integration

---

**Created with ❤️ for Kiranya Homestay**
*Experience authentic village life with modern comforts*

For support or questions, contact the development team.
