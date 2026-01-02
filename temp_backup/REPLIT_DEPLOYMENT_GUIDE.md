# Belgravia Hartford Corporate Website - Replit Deployment Guide

## 🎯 Mission Brief

You are receiving a **cleaned WordPress backup** of the Belgravia Hartford corporate website. Your mission is to **redeploy this site** as a modern, production-ready web application on Replit.

**Important Context:** This site will be linked from a landing page that has two buttons:
1. **Belgravia Hartford Corporate Site** → This project (what you're deploying)
2. **BLGVBTC.com** → Bitcoin Treasury Operations site (already done, don't touch)

---

## 📋 Source Material Overview

### What This Is
- **Company:** Belgravia Hartford - Investment Holdings Company
- **Site Type:** Corporate/Investor Relations website
- **Original URL:** http://belgraviahartford.com
- **Original Platform:** WordPress with custom premium theme
- **Backup Date:** November 22, 2024
- **Cleaned Size:** ~539 MB

### Directory Structure
```
/
├── homedir/
│   └── public_html/           # WordPress installation root
│       ├── wp-admin/          # WP admin (reference only)
│       ├── wp-includes/       # WP core (reference only)
│       ├── wp-content/
│       │   ├── themes/
│       │   │   ├── invested-progression/      # ACTIVE THEME ⭐
│       │   │   ├── invested-progression-child/ # Child theme customizations
│       │   │   └── twentytwentyfive/          # Fallback
│       │   ├── plugins/       # WordPress plugins
│       │   └── uploads/       # CRITICAL: All media, PDFs, images
│       │       ├── 2015-2024/ # Yearly upload folders
│       │       ├── revslider/ # Slider assets
│       │       └── fbrfg/     # Favicon assets
│       └── wp-config.php      # Database config (reference)
└── mysql/
    └── i4c.6c1.mywebsitetransfer.com_1701537722.sql  # Full database dump
```

---

## 🔑 Critical Assets to Preserve

### 1. Media Library (`wp-content/uploads/`)
- **214 PDF documents** - Financial statements, press releases, corporate filings
- **2,733+ JPG images** - Team photos, backgrounds, stock images
- **505 PNG files** - Graphics, logos, icons
- All organized by year (2015-2024)

### 2. Theme Design (`wp-content/themes/invested-progression/`)
- Premium "Invested Progression" theme by Progression Studios
- Business/Investment focused design
- Custom styling, layouts, and components
- Child theme with customizations

### 3. Revolution Slider Content (`uploads/revslider/`)
- "Belgravia One" - Main header slider
- Various slider templates and animations
- Background videos (MP4)

### 4. Database Content (`mysql/*.sql`)
- All pages, posts, menus
- Site settings and options
- User-generated content
- SEO metadata (Yoast)

---

## 🏗️ Recommended Deployment Approach

### Option A: Modern Static Site (RECOMMENDED)
Convert the WordPress content to a modern static site using:
- **Framework:** Next.js, Astro, or similar
- **Styling:** Tailwind CSS or extract the theme CSS
- **Hosting:** Replit static deployment

**Why:** 
- Faster, more secure, no database needed
- Better performance
- Easier to maintain
- No WordPress vulnerabilities

### Option B: Headless WordPress + Frontend
- Deploy WordPress as headless CMS (API only)
- Build modern frontend consuming WP REST API
- Use services like WP Engine or keep WP on separate hosting

### Option C: Full WordPress (Not recommended for Replit)
- Would require MySQL database
- PHP runtime
- More complex setup on Replit

---

## 📄 Site Content Structure

Based on database analysis, the site contains:

### Main Pages
- **Home** - Hero slider, company overview, key metrics
- **About** - Company information, mission, history
- **Team** - Executive team profiles with photos
- **Portfolio/Investments** - Investment holdings
- **Press Releases** - News and announcements (214 PDFs linked)
- **Investor Relations** - Financial documents, reports
- **Contact** - Contact form and information

### Navigation Structure
- Primary menu with main sections
- Footer with links and social media
- Breadcrumb navigation

### Key Features to Replicate
1. **Hero Slider** - Revolution Slider with animated content
2. **Team Showcase** - Grid of team members with bios
3. **Document Downloads** - PDF links for investor documents
4. **Press Release Archive** - Chronological news listing
5. **Contact Form** - Inquiry submission
6. **Responsive Design** - Mobile-friendly layout

---

## 🎨 Design Specifications

### Color Scheme (from theme)
- Primary: Dark/Navy blues
- Accent: Professional gold/amber
- Background: White/Light gray
- Text: Dark gray/black

### Typography
- Professional serif/sans-serif combination
- Clean, corporate aesthetic
- Readable body text

### Layout
- Full-width hero sections
- Contained content areas
- Grid-based layouts
- Sticky/fixed navigation

---

## 📁 Key Files Reference

### Database (mysql/)
```
i4c.6c1.mywebsitetransfer.com_1701537722.sql  # 28MB - Main content DB
```

### Theme Files
```
wp-content/themes/invested-progression/style.css     # Main styles
wp-content/themes/invested-progression/functions.php # Theme functions
wp-content/themes/invested-progression/header.php    # Header template
wp-content/themes/invested-progression/footer.php    # Footer template
wp-content/themes/invested-progression/page.php      # Page template
```

### Important Uploads
```
uploads/fbrfg/                    # Favicons
uploads/revslider/Belgravia One/  # Main slider images
uploads/2018/08/                  # Corporate presentations (large PDFs)
uploads/*/                        # Press releases by year
```

---

## 🔄 Data Extraction Guide

### To Extract Content from SQL:
```sql
-- Pages/Posts
SELECT * FROM wp_posts WHERE post_type IN ('page', 'post') AND post_status = 'publish';

-- Menus
SELECT * FROM wp_terms WHERE term_id IN (SELECT term_id FROM wp_term_taxonomy WHERE taxonomy = 'nav_menu');

-- Options (site settings)
SELECT * FROM wp_options WHERE option_name IN ('siteurl', 'blogname', 'blogdescription');

-- Team members (if custom post type)
SELECT * FROM wp_posts WHERE post_type = 'team';

-- Portfolio items
SELECT * FROM wp_posts WHERE post_type = 'portfolio';
```

### Site Configuration
- **Site Name:** Belgravia Hartford
- **Tagline:** Investment Holdings
- **Admin Email:** jeffpresnail@gmail.com

---

## ✅ Deployment Checklist

### Phase 1: Content Extraction
- [ ] Parse SQL dump for page content
- [ ] Extract menu structure
- [ ] Catalog all uploads/media
- [ ] Map out site hierarchy

### Phase 2: Design Recreation
- [ ] Analyze theme CSS/styling
- [ ] Recreate header/navigation
- [ ] Recreate footer
- [ ] Build page templates
- [ ] Implement responsive design

### Phase 3: Content Migration
- [ ] Create all pages with content
- [ ] Set up document download links
- [ ] Import press releases
- [ ] Add team member profiles
- [ ] Configure contact form

### Phase 4: Assets
- [ ] Copy all images to new hosting
- [ ] Optimize images (compress, webp)
- [ ] Set up favicons
- [ ] Add any necessary fonts

### Phase 5: Polish
- [ ] SEO meta tags
- [ ] Performance optimization
- [ ] Mobile testing
- [ ] Cross-browser testing
- [ ] SSL/HTTPS setup

---

## 🛠️ Technology Recommendations

### For Modern Rebuild
```
Framework: Next.js 14+ or Astro
Styling: Tailwind CSS
Forms: Formspree or similar
Hosting: Replit (static)
Images: Cloudinary or Replit storage
```

### Packages to Consider
```json
{
  "next": "latest",
  "tailwindcss": "latest",
  "framer-motion": "latest",  // For animations
  "@heroicons/react": "latest", // Icons
  "gray-matter": "latest"      // If using markdown
}
```

---

## 📞 Original Site Info

| Item | Value |
|------|-------|
| Domain | belgraviahartford.com |
| Site Title | Belgravia Hartford |
| Tagline | Investment Holdings |
| Theme | Invested Progression v1.6 |
| Contact Email | jeffpresnail@gmail.com |

---

## ⚠️ Important Notes

1. **PDF Documents are Critical** - The `/uploads/` folder contains financial statements, press releases, and corporate documents that MUST be preserved and made downloadable.

2. **Revolution Slider** - The original site used Revolution Slider for the hero. Recreate with modern alternatives like Swiper.js or Framer Motion.

3. **Team Members** - Likely a custom post type or plugin. Check for team data in the database.

4. **SEO Data** - Yoast SEO data is in the database. Extract and apply to new site.

5. **Contact Form** - Original used Contact Form 7. Replace with modern alternative.

6. **No E-commerce** - This is purely informational/corporate, no shopping cart needed.

---

## 🚀 Quick Start

1. **Explore the uploads folder first** - This gives you the visual assets
2. **Review the theme's style.css** - Understand the design system
3. **Query the database** - Extract actual page content
4. **Start with the homepage** - It sets the tone for everything else
5. **Build mobile-first** - Ensure responsive from the start

---

*This backup has been cleaned and optimized. Original 3.4GB reduced to ~539MB by removing redundant backups and unused assets.*

**Good luck! Build something beautiful.** 🎉

