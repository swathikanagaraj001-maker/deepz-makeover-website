/* =====================================================================
   SITE CONFIGURATION FILE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update business details,
   prices, services, offers, testimonials or timings on the website.

   HOW TO USE:
   1. Change the text/number between the quotes " " on the right side.
   2. Do NOT remove commas ( , ) or quotes ( " " ).
   3. Save the file and refresh the website — changes apply everywhere
      (header, footer, contact section, WhatsApp button, booking form).

   This same information is also required in php/config.php — if you
   change a phone number, email or WhatsApp number here, update it
   there too so the booking form email keeps working correctly.
   ===================================================================== */

const SITE_CONFIG = {

  /* ---------- BUSINESS IDENTITY ---------- */
  business: {
    name: "Pradeepa S",
    tagline: "Bridal Makeup Artist & Beautician",
    logoText: "Deepz Makeover",              // shown in navbar/footer as text logo
    aboutTitle: "The Artist Behind the Glow",
    aboutText: "With years of dedicated experience in bridal makeup and beauty artistry, Pradeepa S has transformed hundreds of brides into their most radiant selves. Trained in contemporary and traditional South Indian bridal techniques, every look is crafted to celebrate your natural beauty while honouring timeless elegance. From soft everyday glam to full bridal transformations, each service is delivered with precision, hygiene, and a personal touch.",
  },

  /* ---------- CONTACT DETAILS ---------- */
  contact: {
    mobile: "9025917781",
    mobileDisplay: "+91 90259 17781",
    whatsapp: "919025917781",              // country code + number, no + or spaces (for wa.me links)
    email: "ppradeepa557@gmail.com",
    instagramHandle: "@deepz.make.over",
    instagramUrl: "https://instagram.com/deepz.make.over",
    facebookUrl: "",                        // add Facebook URL here if available, leave blank to hide icon
    address: "Keela Vasal, Srirangam, Tiruchirappalli, Tamil Nadu",
    mapEmbedUrl: "https://www.google.com/maps?q=Keela+Vasal,+Srirangam,+Tiruchirappalli,+Tamil+Nadu&output=embed",
    mapLinkUrl: "https://www.google.com/maps/search/?api=1&query=Keela+Vasal+Srirangam+Tiruchirappalli",
  },

  /* ---------- BUSINESS TIMINGS ---------- */
  timings: [
    { day: "Monday - Saturday", hours: "9:00 AM - 8:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 6:00 PM (By Appointment)" },
  ],

  /* ---------- CURRENT OFFER (shown as a banner strip) ---------- */
  offer: {
    active: true,
    text: "✨ Premium Bridal Makeup | Hair Styling | Mehendi | Skin Care — Book Your Appointment Today",
  },

  /* ---------- SERVICES ---------- */
  services: [
    {
      icon: "bi-gem",
      name: "Bridal Makeup",
      desc: "Full bridal transformation with long-lasting, HD & airbrush makeup tailored to your outfit and skin tone.",
      price: "Starting ₹8,000",
    },
    {
      icon: "bi-scissors",
      name: "Hair Styling",
      desc: "Elegant bridal and party hairstyles — from classic buns to modern draped curls.",
      price: "Starting ₹1,500",
    },
    {
      icon: "bi-flower3",
      name: "Mehendi Design",
      desc: "Intricate bridal and party mehendi in traditional and contemporary patterns.",
      price: "Starting ₹2,000",
    },
    {
      icon: "bi-droplet",
      name: "Skin Care & Facials",
      desc: "Pre-bridal skin treatments and facials to prep and glow your skin before the big day.",
      price: "Starting ₹1,200",
    },
    {
      icon: "bi-stars",
      name: "Party & Occasion Makeup",
      desc: "Glamorous makeup for engagements, receptions, and special occasions.",
      price: "Starting ₹3,000",
    },
    {
      icon: "bi-heart",
      name: "Saree Draping",
      desc: "Professional saree and dupatta draping in traditional and modern styles.",
      price: "Starting ₹800",
    },
  ],

  /* ---------- BRIDAL PACKAGES ---------- */
  packages: [
    {
      name: "Classic Bridal",
      price: "₹12,000",
      features: [
        "HD Bridal Makeup",
        "Hair Styling",
        "Saree/Dupatta Draping",
        "Basic Skin Prep",
      ],
      highlighted: false,
    },
    {
      name: "Signature Bridal",
      price: "₹22,000",
      features: [
        "HD + Airbrush Makeup",
        "Advanced Hair Styling",
        "Bridal Mehendi (Hands)",
        "Pre-Bridal Facial",
        "Draping & Jewellery Setting",
        "1 Trial Session",
      ],
      highlighted: true,
    },
    {
      name: "Luxury Bridal",
      price: "₹35,000",
      features: [
        "Premium Airbrush Makeup",
        "Full Hair & Style Consultation",
        "Bridal Mehendi (Hands & Feet)",
        "2 Pre-Bridal Facials",
        "Reception Look Included",
        "2 Trial Sessions",
        "Complimentary Touch-up Kit",
      ],
      highlighted: false,
    },
  ],

  /* ---------- GALLERY (image + category for filtering) ----------
     NOTE: Mehendi and Skin Care categories are intentionally left
     empty for now (client request) — the gallery will show a polite
     "coming soon" message for those filters instead of a broken/empty
     grid. To add photos later, add new objects here with
     category: "mehendi" or category: "skincare".

     hair-styling-2.jpg and the original mehendi/skincare photos are
     kept out of the active gallery list below (not deleted from the
     images/ folder) so they can be re-added any time by uncommenting
     or copying the pattern used by the other entries.               */
  gallery: [
    { src: "images/bridal-look-1.jpg", category: "bridal", alt: "Traditional bridal makeup look" },
    { src: "images/bridal-look-2.jpg", category: "bridal", alt: "Bridal jewellery and makeup close-up" },
    { src: "images/bridal-look-4.jpg", category: "bridal", alt: "Elegant bridal makeup with jewellery" },
    { src: "images/bridal-look-6.jpg", category: "bridal", alt: "Reception look in cream outfit" },
    { src: "images/gallery-collage-1.jpg", category: "bridal", alt: "Collection of bridal transformations" },
    { src: "images/makeup-process-1.jpg", category: "bridal", alt: "Bridal hair styling with draping" },
    { src: "images/makeup-process-2.jpg", category: "bridal", alt: "Bridal hair styling with draping" },
    { src: "images/mehendi-1.jpg", category: "bridal", alt: "Bridal hair styling with draping" },
    { src: "images/mehendi-2.jpg", category: "bridal", alt: "Bridal hair styling with draping" },
    { src: "images/makeup-process-3.jpg", category: "bridal", alt: "Bridal hair styling with draping" },

    



    { src: "images/bridal-look-3.jpg", category: "hair", alt: "Elegant bridal hair styling" },
    { src: "images/hair-styling-1.jpg", category: "hair", alt: "Bridal hair styling in progress" },
    { src: "images/bridal-look-5.jpg", category: "hair", alt: "Bridal hair styling with draping" },
   

    

    

    /* Mehendi — intentionally empty for now
       { src: "images/mehendi-1.jpg", category: "mehendi", alt: "Intricate bridal mehendi design" },
       { src: "images/mehendi-2.jpg", category: "mehendi", alt: "Bridal mehendi hands close-up" }, */

    /* Skin Care — intentionally empty for now
       { src: "images/facial-skincare-1.jpg", category: "skincare", alt: "Pre-bridal facial treatment" }, */
  ],

  /* ---------- BEFORE & AFTER / TRANSFORMATION STORIES ----------
     Currently curated to a single featured comparison per client
     request. Add more objects in this same format to feature
     additional transformations later.                              */
  transformations: [
    {
      before: "images/hair-styling-2.jpg",
      after: "images/bridal-look-5.jpg",
      // before:"/images/makeup-process-3.jpg",
      label: "Complete Bridal Transformation",
    },
  ],

  /* ---------- TESTIMONIALS ---------- */
  testimonials: [
    {
      name: "Sangeetha R.",
      role: "Bride, March 2026",
      text: "Pradeepa made me feel like the most beautiful version of myself on my wedding day. The makeup stayed flawless for over 12 hours through all the rituals!",
      rating: 5,
    },
    {
      name: "Divya K.",
      role: "Bride, January 2026",
      text: "Her attention to detail is unmatched. From the trial session to the final look, she understood exactly what I wanted. Highly recommend for bridal makeup.",
      rating: 5,
    },
    {
      name: "Meena S.",
      role: "Reception Client",
      text: "Booked her for my reception look and it was stunning. Professional, punctual, and so talented with hair styling too.",
      rating: 5,
    },
    {
      name: "Kavitha M.",
      role: "Pre-Bridal Client",
      text: "The pre-bridal skin care sessions made such a visible difference. My skin was glowing on my wedding day thanks to her guidance.",
      rating: 5,
    },
  ],

  /* ---------- FAQ ---------- */
  faqs: [
    {
      q: "How far in advance should I book my bridal makeup?",
      a: "We recommend booking at least 2-3 months in advance, especially during wedding season, to ensure availability and time for a trial session.",
    },
    {
      q: "Do you offer trial sessions before the wedding day?",
      a: "Yes, trial sessions are included in our Signature and Luxury Bridal packages, and can be added separately to the Classic package on request.",
    },
    {
      q: "What brands of makeup products do you use?",
      a: "We use a mix of premium international and professional-grade cosmetic brands suited to Indian skin tones, all skin-safe and long-lasting.",
    },
    {
      q: "Do you travel to the wedding venue?",
      a: "Yes, on-location services are available across Tiruchirappalli and nearby areas. Travel charges may apply depending on distance.",
    },
    {
      q: "How long does bridal makeup take?",
      a: "A full bridal makeup and hair styling session typically takes 2 to 3 hours depending on the look and draping requirements.",
    },
    {
      q: "Is advance payment required to confirm a booking?",
      a: "Yes, a booking advance is required to block your date. Full details are shared once you confirm your appointment.",
    },
  ],

};
