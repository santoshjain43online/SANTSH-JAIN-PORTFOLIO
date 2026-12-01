/* ==========================================================================
   SANTOSH JAIN — SITE CONFIGURATION
   --------------------------------------------------------------------------
   Everything you are likely to update lives in this one file:
     1. CONTACT        email, phone, location
     2. SOCIAL         Instagram, Facebook, YouTube, LinkedIn
     3. RESUME         path to the PDF
     4. WALKTHROUGHS   YouTube videos (add / remove / reorder freely)
     5. CATEGORIES     portfolio disciplines, their cover images and copy
   The layout reads from here, so editing this file never breaks the design.
   ========================================================================== */

window.SITE = {

  /* 1. CONTACT ------------------------------------------------------------ */
  contact: {
    email: "santoshjain43@gmail.com",
    phone: "+919901204811",          // used for the tel: link (no spaces)
    phoneDisplay: "+91 99012 04811", // how the number is shown
    location: "Bangalore, Karnataka, India"
  },

  /* 2. SOCIAL ------------------------------------------------------------- */
  // Leave a url as "" to show the icon greyed-out and unclickable.
  social: {
    instagram: "https://www.instagram.com/santoshjain4343/",
    facebook:  "", // TODO: paste your Facebook profile URL here — none was found in the project files
    youtube:   "https://www.youtube.com/@JainCreationStudio",
    linkedin:  "https://www.linkedin.com/in/santosh-jain-21799670"
  },

  /* 3. RESUME ------------------------------------------------------------- */
  resume: "assets/resume/Santosh_Kumar_Resume.pdf",

  /* 4. YOUTUBE WALKTHROUGHS ----------------------------------------------- */
  // id    = the part after "watch?v=" in the YouTube link
  // title = shown on the site; place = small label under the title
  // Thumbnails are loaded automatically from YouTube.
  walkthroughs: [
    { id: "-09QTCSbxYc", title: "SB Lake & Garden",  place: "Kalaburagi" },
    { id: "mjs2H-et5Jk", title: "Namokar Tirth",     place: "Video presentation" },
    { id: "zvyY12oU6ik", title: "Solapur University", place: "Architectural walkthrough" }
  ],

  /* 5. PORTFOLIO CATEGORIES ----------------------------------------------- */
  // key   = folder name in assets/images/ (or "walkthroughs")
  // cover = file inside that folder used as the category image
  categories: [
    { key: "interior",       title: "Interior Design",
      short: "Interior",     cover: "06-interior01-6.jpeg",
      text: "Interior design and space planning for residential and commercial spaces." },
    { key: "exterior",       title: "Exterior / Architectural Visualization",
      short: "Exterior",     cover: "15-exterior-21.jpeg",
      text: "Photorealistic architectural visualization, from private residences to institutional campuses." },
    { key: "landscape",      title: "Landscape Design",
      short: "Landscape",    cover: "03-landscape-11.jpeg",
      text: "Lakefronts, parks and public gardens visualised at the scale of the site." },
    { key: "industrial",     title: "Industrial Visualization",
      short: "Industrial",   cover: "07-industrial-5.jpeg",
      text: "Plants, campuses and infrastructure presented at master-plan scale." },
    { key: "product-design", title: "Product Design",
      short: "Product",      cover: "02-product-design-1.png",
      text: "Product concepts and 3D prototypes, developed from idea to presentation." },
    { key: "walkthroughs",   title: "Architectural Walkthroughs",
      short: "Walkthroughs", cover: null,
      text: "Walkthrough animations, published on the Jain Creation Studio YouTube channel." },
    { key: "floor-plans",    title: "Floor Plans",
      short: "Floor Plans",  cover: "01-floorplan.jpg",
      text: "Rendered plans that communicate layout and space planning at a glance." }
  ]
};
