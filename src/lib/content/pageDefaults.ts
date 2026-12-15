/**
 * The text of each website page, exactly as it was written in the code.
 * Safe to import from both server and client code.
 */
export const PAGE_DEFAULTS = {
  heroFirst: {
    line1: "Every dose",
    line2: "we make carries",
    line3: "someone’s hope.",
    gold1: "That is why we care",
    gold2: "about every detail.",
    image: "/images/hero-building.jpg",
    imageAlt: "The Merrix Life Sciences building with the company logo",
  },
  homeIntro: {
    text: "Merrix Life Sciences is a Delhi-based pharmaceutical company, serving the needs of patients and customers in India. We are building our portfolio across therapy areas such as women’s health, gastroenterology, nephrology, cardiology, urology, dermatology, pain and surgical care and liver care, along with nutraceuticals. Our aim is to deliver high-quality medicines that physicians and patients can trust.",
    button: "Know More",
  },
  homePurpose: {
    title: "Touching Lives Every Minute",
    text: "Every minute counts, especially in healthcare. Behind each Merrix Life Sciences medicine is a patient counting on it, and we work to bring hope, strength and resilience, one prescription at a time.",
    button: "Explore Products",
    href: "/products",
    image: "/images/touching-lives.jpg",
    imageAlt: "A grandmother being hugged by her granddaughter at home",
  },
  homeStory: {
    title: "The Merrix Story",
    text: "Merrix Life Sciences is a pharmaceutical company based in Okhla Phase-1, New Delhi, serving the needs of patients and customers in India. We are building a portfolio across women’s health, gastroenterology, nephrology, cardiology, urology, dermatology, pain and surgical care, liver care and nutraceuticals, so that physicians and patients can rely on high-quality medicines.",
    button: "About Merrix",
    href: "/about",
    image: "/images/story.jpg",
    imageAlt: "A team discussing medicine packaging in an office",
  },
  homeHeadings: {
    press: "Press Release",
    therapies: "Therapies We Are Present In",
    findOut: "Find Out More",
    readMore: "Read More",
  },

  /* ---------------- About ---------------- */
  aboutHero: {
    title: "Serving patients with medicines they can trust",
    goldLine1: "With a promise of care,",
    goldLine2: "every day.",
    image: "/images/about-globe.png",
    imageAlt: "People standing together in the shape of a globe",
  },
  aboutIntro: {
    title: "About Us",
    text: "Merrix Life Sciences is a pharmaceutical company based in Okhla Phase-1, New Delhi. Our portfolio covers pharmaceuticals, sterile injectables, nutraceuticals and healthcare products. We work with healthcare providers and distribution partners in India and abroad, with documented quality systems aligned to WHO, ISO, GMP and CDSCO guidelines.",
    highlights: ["5+ Products", "Built on Trust", "100% Batch Traceability", "Headquartered in New Delhi"],
  },
  aboutTabs: {
    tabVision: "Our Vision",
    tabMerrixology: "Merrixology",
    tabValues: "Values",
  },
  aboutVision: {
    text: "To be a trusted life sciences partner, making quality medicines available to the patients who need them.",
    image: "/images/vision.jpg",
    imageAlt: "A pharmacist handing a medicine box to an elderly woman at a pharmacy counter",
  },
  aboutMerrixology: {
    intro: "Merrixology, a combination of Merrix and ideology, is the way we work at Merrix Life Sciences.",
    items: [
      { title: "Humility", points: ["Listen before we answer", "Let the work speak for itself", "Put the team before the individual", "Learn from every mistake"] },
      { title: "Integrity", points: ["Do what is right, even when it is harder", "Be honest and fair with everyone", "Record work exactly as it was done", "Speak up when something is wrong"] },
      { title: "Passion", points: ["Remember the patient behind every pack", "Own the task until it is finished", "Help colleagues grow", "Give our best every day"] },
      { title: "Innovation", points: ["Look for better ways to formulate and deliver", "Welcome new ideas", "Question old habits", "Keep raising the standard"] },
    ],
    image: "/images/advantage-right.jpg",
    imageAlt: "A member of the Merrix team",
  },
  aboutValues: {
    intro: "Our values are our promise to patients, partners and our people.",
    items: [
      { title: "Quality", text: "Get it right the first time, in every batch." },
      { title: "Consistency", text: "Deliver the same standard, order after order." },
      { title: "Innovation", text: "Use new ideas and technology to meet patient needs." },
      { title: "Trust", text: "Be open and straightforward in every dealing." },
      { title: "Reliability", text: "Keep our processes disciplined and our promises kept." },
    ],
    image: "/images/pharma-vials.jpg",
    imageAlt: "Medicine vials",
  },
  aboutJourney: {
    steps: [
      { title: "Diversified Portfolio", text: "Our portfolio covers pharmaceuticals, sterile injectables, nutraceuticals and healthcare products, in dosage forms such as film-coated tablets, sustained release capsules, softgels, injections and infusions.", image: "/images/cat-nutraceuticals.jpg", imageAlt: "Tablets" },
      { title: "Driven by Innovation", text: "Our formulation scientists work on stable, patient-friendly medicines, from pre-formulation studies and process validation to technology transfer and regulatory dossiers in CTD and ACTD formats.", image: "/images/insight-rd.jpg", imageAlt: "A scientist looking at a test tube" },
      { title: "Footprint", text: "From our corporate office in Okhla Phase-1, New Delhi, we work with hospitals, healthcare providers and distribution partners in India and abroad, with temperature-monitored packaging and dependable institutional supply.", image: "/images/story.jpg", imageAlt: "A team discussing medicine packaging in an office" },
    ],
  },
  aboutConduct: {
    title: "Our Code of Conduct",
    text: "Our Code of Conduct guides the way we work every day. It asks everyone at Merrix to put patient safety first, follow the law and our quality systems, keep honest records, treat people with respect and raise concerns without fear. We expect the same of the partners who work with us.",
    button: "Request our Code of Conduct",
    href: "/contact",
  },

  /* ---------------- Quality ---------------- */
  qualityHero: {
    title: "Quality",
    text: "Quality is not something we compromise on. Read how we look after it.",
    image: "/images/quality-hero.jpg",
  },
  qualityVision: {
    title: "Our Quality Vision",
    text: "We want quality to be part of how everyone at Merrix works, not a check at the end. We keep improving our quality system, train our people and encourage them to speak up. Safe, good-quality medicines are everyone’s responsibility.",
  },
  qualitySystem: {
    title: "Quality Management System",
    text: "Our documented quality system covers formulation development, technology transfer, batch release and supply. It is aligned with WHO, ISO, GMP and CDSCO guidelines, so that medicines stay consistent from one batch to the next.",
    image: "/images/quality-system.jpg",
    imageAlt: "Hands checking a tablet blister strip against a printed checklist",
  },
  qualityPractices: {
    title: "Our Quality Practices",
    items: [
      { title: "Documented Processes", text: "Work follows written procedures, and records show what was done, when and by whom." },
      { title: "Batch Traceability", text: "Each batch can be traced from raw material to dispatch." },
      { title: "Stability Studies", text: "Stability studies in line with ICH guidelines help us set shelf life and storage conditions." },
      { title: "Supplier Qualification", text: "Suppliers are assessed before we work with them, and reviewed while we do." },
      { title: "Learning from Deviations", text: "When something goes wrong, we find the cause, correct it and act to stop it happening again." },
      { title: "Safe Supply", text: "Temperature-monitored packaging and handling protect medicines on the way." },
    ],
    complaintText: "Noticed a problem with one of our medicines?",
    complaintLink: "Report a quality complaint",
  },

  /* ---------------- R&D ---------------- */
  rdHero: {
    title: "Innovation",
    text: "Our formulation teams work on stable, patient-friendly medicines across oral solids, sterile injectables and nutraceuticals, from early formulation to commercial scale-up.",
    image: "/images/rd-hero.jpg",
  },
  rdCards: {
    items: [
      { title: "Our Research Philosophy", image: "/images/rd-research.jpg", text: "We start with the patient. We listen to what healthcare professionals need, then work on medicines that are stable, consistent and easy to use. Quality is designed into a product from the first step, not checked only at the end." },
      { title: "Technology", image: "/images/rd-technology.jpg", text: "Our formulation work covers film-coated and modified-release tablets, sustained release capsules, softgels, lyophilised injections and infusions, from pre-formulation and excipient compatibility to process validation and technology transfer." },
      { title: "Regulatory Readiness", image: "/images/rd-regulatory.jpg", text: "Development is planned around the documents a product needs. This includes stability studies as per ICH guidelines, including Zone IVb conditions, and dossiers in CTD or ACTD format for domestic and export filings." },
    ],
  },

  /* ---------------- Responsibility ---------------- */
  respHero: {
    title: "Turning Responsibility into Action",
    subtitle: "Care that goes beyond the pack.",
    image: "/images/responsibility-heart.png",
    imageAlt: "People standing together in the shape of a heart",
  },
  respStatement: {
    text: "At Merrix, responsibility is part of everyday work. It shows in how we treat patients, our people and partners, and the world around us.",
  },
  respPillars: {
    items: [
      { title: "Environment", aims: ["Use energy and water with care", "Cut waste, and dispose of it safely", "Choose packaging sensibly"] },
      { title: "People and Patients", aims: ["Put patient safety first", "Give our team a safe, respectful workplace", "Help people learn and grow"] },
      { title: "Governance", aims: ["Do business honestly and within the law", "Protect the information people share with us", "Listen when someone raises a concern"] },
    ],
  },
  respSafety: {
    title: "Patient Safety",
    text: "If you or someone you care for has a side effect from one of our medicines, please tell us. In an emergency, contact a doctor first.",
    button: "Report a Side Effect",
    href: "/contact",
  },

  /* ---------------- Services ---------------- */
  servicesHero: {
    title: "Services",
    image: "/images/services-hero.jpg",
  },
  servicesIntro: {
    intro: "Merrix Life Sciences supports healthcare organisations, distributors and pharmaceutical companies beyond our own products. Our team in New Delhi helps with product development, regulatory documentation, distribution and technical consulting.",
    listLead: "We offer the following services:",
    enquirePrefix: "Enquire about",
  },
  servicesList: {
    items: [
      { id: "product-development", title: "Product Development", image: "/images/service-development.jpg", imageAlt: "A team discussing medicine packaging designs at a table", points: ["Dosage form design and optimisation for oral solids, liquids and sterile injectables", "Pre-formulation and excipient compatibility studies", "Real-time and accelerated stability studies as per ICH guidelines", "Pilot scale-up, technology transfer and commercial batch validation"] },
      { id: "regulatory-support", title: "Regulatory Support", image: "/images/service-regulatory.jpg", imageAlt: "A woman reviewing a thick document file at her desk", points: ["CTD and ACTD dossier compilation and review", "CDSCO and state licensing documentation", "Post-approval variations and pharmacovigilance support"] },
      { id: "distribution", title: "Distribution & Market Access", image: "/images/service-distribution.jpg", imageAlt: "A worker loading medicine cartons into a refrigerated delivery van", points: ["Supply to hospitals, institutions and distributors", "Temperature-monitored storage, logistics and dispatch", "Tender fulfilment", "Export documentation and customs compliance"] },
      { id: "consulting", title: "Technical Consulting", image: "/images/service-consulting.jpg", imageAlt: "A senior consultant guiding a colleague on a medicine packing floor", points: ["Mock regulatory inspections and gap remediation", "Quality system procedures (SOPs) and staff training", "Root-cause analysis and corrective action support", "GMP readiness assessments"] },
    ],
  },
  servicesFooter: {
    queryLead: "Please write to us at",
    querySuffix: "for any further queries.",
    closing: "Tell us what you need, and we will discuss the scope, the documents required and the timeline with you before any work begins.",
  },

  /* ---------------- Careers ---------------- */
  careersHero: {
    title: "Our Employee Promise: Grow With Purpose",
    text: "At Merrix, the work we do matters to someone’s health. We want you to learn, take charge and grow with us.",
    image: "/images/careers-hero.jpg",
  },
  careersPromise: {
    title: "Grow With Purpose at Merrix",
    text1: "We believe people do their best when they are trusted, heard and given room to learn. Whether you work on formulation, quality, regulatory affairs or business development, what you do helps medicines reach the people who need them.",
    text2: "Our employee promise rests on three pillars: Learn Every Day, Own Your Work and Grow Together.",
  },
  careersPillars: {
    items: [
      { first: "Learn", second: "Every Day", lead: "Every role is a chance to learn something new.", text: "Work alongside people in formulation, quality, regulatory and commercial teams, ask questions freely and build skills that stay with you." },
      { first: "Own", second: "Your Work", lead: "Take responsibility and see it through.", text: "Bring your ideas, make thoughtful decisions and know how your work reaches the patient at the other end." },
      { first: "Grow", second: "Together", lead: "No one does their best work alone.", text: "We aim for a team that supports one another, shares what it knows and treats everyone with respect." },
    ],
  },
  careersCulture: {
    title: "Culture",
    text: "Our culture is built on mutual respect, empathy and doing what is right. We describe the way we work as Merrixology: Humility, Integrity, Passion and Innovation.",
    button: "Read about Merrixology",
    image: "/images/careers-culture.jpg",
    imageAlt: "Colleagues talking and laughing around a table",
  },
  careersValues: {
    title: "At Merrix, we live our values of quality, consistency, innovation, trust and reliability.",
    text: "These values form the core of our culture and guide us towards our vision of being a trusted life sciences partner.",
    image: "/images/careers-values.jpg",
  },
  careersWork: {
    title: "Work With Us",
    text: "We look for people who care about getting things right. You will find clear responsibilities, a variety of work to learn from and colleagues who are willing to teach.",
    scamTitle: "Beware of Job Scams and Fake Job Advertisements",
    scamWarning: "Some people post fake job openings to collect money or personal information. Merrix Life Sciences does not ask any candidate to pay for an application, interview or job offer. Check openings on this page, and never send money or bank details to anyone offering you a job with us.",
  },

  /* ---------------- Products page ---------------- */
  productsHero: { image: "/images/products-hero.jpg" },
  productsIntro: {
    title: "Products",
    text: "Merrix Life Sciences offers a focused portfolio of pharmaceuticals, injectables, nutraceuticals and healthcare products for hospitals, clinics, pharmacies and distributors.",
    viewPrefix: "View",
  },
  productsList: {
    title: "Our Products",
    helpText: "Need product details or a Certificate of Analysis?",
    helpLink: "Contact us",
  },

  /* ---------------- Contact ---------------- */
  contactHero: {
    titleStart: "Contact",
    titleGold: "Us",
    text: "We’re here to listen, support and collaborate. Get in touch with our team for any queries or concerns.",
    image: "/images/contact-hero.jpg",
  },
  contactReports: {
    adverseTitle: "Adverse Event Reporting",
    adverseText: "Email us about any side effect or unwanted experience linked to the use of our medicines. In an emergency, contact a doctor first.",
    complaintTitle: "Product Quality Complaint Reporting",
    complaintText: "Email us about any complaint regarding the quality or packaging of our medicines.",
    helpText: "For queries related to products, supply, regulatory support and distribution, our team will be happy to assist you.",
  },
  contactOffice: {
    title: "Corporate Office",
    hours: "Mon – Sat, 9:30 AM – 6:30 PM",
    mapLabel: "View on map",
    whatsappLabel: "Chat on WhatsApp",
    image: "/images/story.jpg",
    imageAlt: "A team discussing medicine packaging in an office",
  },
};
