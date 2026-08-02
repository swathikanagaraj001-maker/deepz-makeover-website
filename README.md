# Deepz Makeover — Pradeepa S | Bridal Makeup Artist & Beautician Website

A premium, fully responsive website built with HTML5, CSS3, Bootstrap 5,
JavaScript, PHP, and MySQL (PHPMailer for booking emails).

## 📁 Project Structure

```
pradeepa-makeover/
├── index.html              → Main website (all sections)
├── css/
│   └── style.css           → All custom styling (theme, layout, animations)
├── js/
│   ├── config.js           → ⭐ EDIT THIS to change any content on the site
│   └── main.js              → Renders content + handles interactivity (no need to edit for content changes)
├── php/
│   ├── config.php           → ⭐ EDIT THIS for contact/SMTP/database settings
│   ├── send-booking.php     → Handles booking form submissions (saves to DB + emails via PHPMailer)
│   └── PHPMailer/
│       └── README.md        → How to install PHPMailer (Composer or manual)
├── sql/
│   └── database.sql         → Import this into MySQL to create the bookings table
└── images/                  → All client-provided photos (see mapping below)
```

## ✏️ How to Edit Content (No Coding Needed)

**Everything editable lives in TWO files:**

1. **`js/config.js`** — controls what's shown on the website:
   - Business name, tagline, about text
   - Phone, WhatsApp, email, Instagram, Facebook, address, map link
   - Business timings
   - Current offer banner
   - Services list & prices
   - Bridal packages & pricing
   - Gallery images & categories
   - Before & after image pairs
   - Testimonials
   - FAQ questions & answers

2. **`php/config.php`** — controls the backend (booking emails):
   - Owner email (where booking requests are sent)
   - WhatsApp number
   - SMTP mail server credentials
   - MySQL database credentials

> If you change the phone/email/WhatsApp number, update it in **both**
> files so the website display and the booking backend stay in sync.

## 🚀 Deployment Steps

1. Upload the whole project folder to your PHP-enabled web host.
2. Import `sql/database.sql` into your MySQL database (via phpMyAdmin
   or CLI).
3. Edit `php/config.php` with your real database and SMTP credentials.
4. Install PHPMailer — see `php/PHPMailer/README.md` for two options
   (Composer or manual install).
5. Open `index.html` in a browser (or your domain) — you're live!

## 🖼️ Image Placement Logic

Each uploaded photo was reviewed and placed based on its content:

| Image | Used In |
|---|---|
| `owner-portrait.jpg` | Hero background (homepage) + About section |
| `bridal-look-1.jpg` to `bridal-look-6.jpg` | Bridal gallery, Bridal Packages section, Before/After "after" shots |
| `hair-styling-1.jpg`, `hair-styling-2.jpg` | Gallery — Hair Styling category |
| `mehendi-1.jpg`, `mehendi-2.jpg` | Gallery — Mehendi category |
| `facial-skincare-1.jpg` | Gallery — Skin Care category |
| `makeup-process-1/2/3.jpg` | Before/After "in-progress" shots + testimonials section background |
| `gallery-collage-1.jpg` | Gallery — Bridal category |

To replace or add images: drop the new file into `images/`, then
reference its filename in the relevant array inside `js/config.js`
(`gallery`, `transformations`, etc.).

## 🎨 Design System

- **Colors:** Rose Gold (#B76E79), Ivory (#FBF7F2), Beige (#EFE2CE), Soft Black (#211C1B)
- **Typography:** Cormorant Garamond (display), Jost (body/UI), Tangerine (script accent)
- **Effects:** Glassmorphism cards, scroll-reveal animations, animated hero, draggable before/after slider

## 📱 Booking Flow

When a visitor submits the Appointment Booking form:
1. WhatsApp opens in a new tab with a pre-filled message to the configured WhatsApp number.
2. The same details are sent via `fetch()` to `php/send-booking.php`, which saves them to MySQL and emails the salon owner using PHPMailer.
