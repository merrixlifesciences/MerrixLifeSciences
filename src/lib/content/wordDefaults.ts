/**
 * Fixed words and pages that are editable from the admin panel. The values here
 * are what the website shows until somebody changes them.
 * In texts, {name}, {email}, {phone} and {address} are replaced with the company details.
 */
export const WORD_DEFAULTS = {
  footer: {
    columns: [
      {
        title: "About Merrix",
        links: [
          { label: "Vision & Values", href: "/about#vision-values" },
          { label: "Responsibility", href: "/responsibility" },
        ],
      },
      {
        title: "Operations",
        links: [
          { label: "Products", href: "/products" },
          { label: "Innovation", href: "/rd" },
          { label: "Quality", href: "/quality" },
        ],
      },
      {
        title: "Work With Us",
        links: [
          { label: "Careers", href: "/careers" },
          { label: "Current Openings", href: "/careers#openings" },
        ],
      },
      {
        title: "Quick Links",
        links: [
          { label: "Contact Us", href: "/contact" },
          { label: "Partner with us", href: "/contact" },
        ],
      },
    ],
    contactTitle: "Get in Touch",
    privacyLabel: "Privacy Policy",
    disclaimerLabel: "Disclaimer",
  },

  contactSide: {
    blocks: [
      { title: "Business Development", before: "Please", linkText: "click here", after: "to partner with Merrix.", opens: "Partnership email", href: "" },
      { title: "Careers", before: "Please", linkText: "click here", after: "to see current openings.", opens: "Link below", href: "/careers" },
      { title: "Adverse Event Reporting", before: "Please", linkText: "click here", after: "to email a report.", opens: "Side effect report email", href: "" },
      { title: "Product Quality Complaint", before: "Please", linkText: "click here", after: "to email a complaint.", opens: "Quality complaint email", href: "" },
    ],
  },

  contactForm: {
    heading: "Send us a message",
    intro: "Fill in the form and tell us what you need. Fields marked * are required.",
    topicLabel: "What is your query about?",
    topics: ["General Inquiry", "Product Portfolio & Supply", "Regulatory & Dossier Support", "Distribution Partnership"],
    nameLabel: "Name",
    namePlaceholder: "Your full name",
    companyLabel: "Company Name",
    companyPlaceholder: "Your company",
    countryLabel: "Country",
    countryPlaceholder: "Your country",
    cityLabel: "City / District",
    cityPlaceholder: "Your city",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    phoneLabel: "Phone",
    phonePlaceholder: "Your phone number",
    messageLabel: "Message",
    messagePlaceholder: "How can we help you?",
    privacyBefore: "See our",
    privacyAfter: "for how we handle your details.",
    button: "Send Message",
    sending: "Sending...",
    success: "Thank you! Your message has been sent. Our team will get back to you soon.",
  },

  jobForm: {
    openingsTitle: "Current Openings",
    noOpenings: "There are no openings right now. You can still send us your CV.",
    applyButton: "Apply Now",
    noMatch: "No matching role?",
    generalLink: "Send a general application",
    applyAt: "Apply at",
    nameLabel: "Full Name",
    emailLabel: "Email",
    phoneLabel: "Phone",
    cityLabel: "City",
    experienceLabel: "Experience and qualifications",
    cvBold: "Attach your CV in the email that opens",
    cvText: "then press send. It cannot be attached here.",
    submitButton: "Continue to Email",
  },

  productWords: {
    categoriesTitle: "Categories",
    allProducts: "All Products",
    searchPlaceholder: "Search products",
    noMatch: "No matching products. Try another search or category.",
    showMore: "Show more",
    quoteButton: "Request Quote",
    whatsappButton: "Ask on WhatsApp",
    compositionLabel: "Composition",
    sizesLabel: "Available sizes",
    detailsTitle: "Product Details",
    codeLabel: "Product code",
    categoryLabel: "Category",
    formLabel: "Dosage form",
    packLabel: "Pack size",
    standardLabel: "Standard",
    helpTitle: "Need more information?",
    helpText:
      "Please read the product label and pack insert for storage, shelf life and directions for use. For a Certificate of Analysis or other documents, write to us.",
    helpButton: "Contact us",
    relatedTitle: "Related Products",
    viewAll: "View all products",
  },

  newsWords: {
    highlightsTitle: "Key highlights",
    glanceTitle: "At a glance",
    dateLabel: "Date",
    categoryLabel: "Category",
  },

  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    intro: "This policy explains what information {name} receives from you, and what we do with it.",
    sections: [
      {
        heading: "Information we receive",
        text: "We receive information only when you choose to send it to us by email, phone or WhatsApp.",
        points: [
          "Contact details such as your name, company, city, country, email address and phone number",
          "The content of your enquiry or job application",
          "Details in a side effect or product quality report, which may include health information such as age, sex, medicines taken and what happened",
        ],
      },
      {
        heading: "This website",
        text: "The contact and job application forms do not save your details on this website. They open your own email app with the message filled in, and nothing reaches us until you press send.\n\nThis website does not set cookies of its own and does not use analytics or advertising trackers. The company that hosts it may keep standard technical logs, such as IP address and browser type, to keep it secure and working.",
        points: [] as string[],
      },
      {
        heading: "How we use it",
        text: "",
        points: [
          "To reply to you and provide what you asked for",
          "To assess job applications",
          "To monitor the safety and quality of our medicines",
          "To meet our legal and regulatory duties",
        ],
      },
      {
        heading: "Sharing",
        text: "We do not sell your information. We share it only with service providers who help us run our business, with partners where needed to answer your request, and with regulators or authorities where the law requires it, including for medicine safety reporting.",
        points: [] as string[],
      },
      {
        heading: "How long we keep it",
        text: "We keep information only as long as we need it for the reason you sent it, or as long as the law requires. Medicine safety records may have to be kept for many years.",
        points: [] as string[],
      },
      {
        heading: "Your choices",
        text: "You can ask to see, correct or delete the information we hold about you, withdraw your consent, or raise a complaint, as allowed by applicable Indian data protection law. Write to {email}.",
        points: [] as string[],
      },
      {
        heading: "Other websites and apps",
        text: "Links on this site, such as WhatsApp and Google Maps, take you to services run by others. Their own privacy policies apply there.",
        points: [] as string[],
      },
      {
        heading: "Changes and contact",
        text: "We may update this policy, and the date above will change when we do. For questions, write to {email} or to {name}, {address}.",
        points: [] as string[],
      },
    ],
  },

  disclaimer: {
    title: "Disclaimer",
    updated: "December 2026",
    intro: "Please read this before using the {name} website. By using it, you accept the terms below.",
    sections: [
      {
        heading: "Not medical advice",
        text: "Nothing on this website is medical advice, or a substitute for advice from a registered medical practitioner. Do not start, stop or change a medicine because of what you read here.\n\nPrescription medicines should be used only as prescribed by a registered medical practitioner.",
        points: [] as string[],
      },
      {
        heading: "Products",
        text: "Product information is for general reference. Products, dosage forms and approvals may differ from country to country, and a product shown here may not be available or approved where you are. Always read the label and the package insert.",
        points: [] as string[],
      },
      {
        heading: "Accuracy",
        text: "We try to keep this website correct and up to date, but we do not promise that it is complete or free of errors. We may change it at any time. To the extent the law allows, we are not liable for loss arising from reliance on it.",
        points: [] as string[],
      },
      {
        heading: "Links to other websites",
        text: "We do not control websites we link to and are not responsible for their content.",
        points: [] as string[],
      },
      {
        heading: "Ownership",
        text: "The text, logo and design of this website belong to {name} or are used with permission. Names and marks of other organisations belong to their owners.",
        points: [] as string[],
      },
      {
        heading: "Governing law",
        text: "This website and these terms are governed by the laws of India, and the courts at New Delhi have jurisdiction.",
        points: [] as string[],
      },
      {
        heading: "Side effects and complaints",
        text: "To report a side effect or a product quality problem, see our [contact page](/contact).",
        points: [] as string[],
      },
    ],
  },

  seo: {
    homeTitle: "{name} | Advanced Pharma Solutions for a Healthier World",
    homeDescription:
      "Delhi-based life sciences and pharmaceutical company delivering compliant formulations, sterile injectables, nutraceuticals, and healthcare products.",
    aboutTitle: "About Us",
    aboutDescription: "About {name}, a pharmaceutical company in Okhla Phase-1, New Delhi: our vision, values, portfolio and code of conduct.",
    productsTitle: "Products",
    productsDescription: "{name} products: pharmaceuticals, injectables, nutraceuticals and healthcare products.",
    servicesTitle: "Services",
    servicesDescription: "{name} services: product development, regulatory support, distribution and market access, and technical consulting.",
    rdTitle: "Innovation",
    rdDescription: "Formulation research and development at {name}: our research philosophy, technology and regulatory readiness.",
    qualityTitle: "Quality",
    qualityDescription: "How {name} looks after quality: documented processes, batch traceability, stability studies and safe supply.",
    responsibilityTitle: "Responsibility",
    responsibilityDescription: "{name}' commitments on patient safety, people, the environment and fair business.",
    careersTitle: "Careers",
    careersDescription: "Work at {name} in New Delhi: our employee promise, culture and current openings.",
    contactTitle: "Contact",
    contactDescription: "Contact {name} at {address} or call {phone}.",
    privacyTitle: "Privacy Policy",
    privacyDescription: "How {name} handles the information you share with us.",
    disclaimerTitle: "Disclaimer",
    disclaimerDescription: "Terms on which the information on the {name} website is provided.",
  },
};

/** Sections of single words: a box left empty goes back to the standard wording. */
export const WORD_KEYS = ["contactForm", "jobForm", "productWords", "newsWords", "seo"];
