// Central, editable site content. Update prices, FAQ, social links and testimonials here.

export const SITE = {
  name: "Suzanne Leamy",
  tagline: "Independent Book Visibility Specialist",
  email: "roseben.bookgrowth@gmail.com",
  // Optional: paste a Formspree (or similar) endpoint to receive form submissions directly.
  // Leave empty to open the visitor's email app with the details pre-filled.
  formEndpoint: "",
};

// Add real profile URLs to show them in the footer and About page. Empty values are hidden.
export const SOCIAL_LINKS: { label: string; url: string }[] = [
  { label: "LinkedIn", url: "" },
  { label: "Instagram", url: "" },
  { label: "X / Twitter", url: "" },
];

export type Plan = {
  name: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$49",
    unit: "per book",
    description: "For authors who want targeted Listopia research and basic visibility support.",
    features: [
      "Book and genre review",
      "Relevant Listopia research",
      "Targeted list identification",
      "Basic placement/visibility support",
      "Completion update",
    ],
    cta: "Choose Starter",
  },
  {
    name: "Standard",
    price: "$99",
    unit: "per book",
    description: "For authors who want a broader visibility effort.",
    features: [
      "Everything in Starter",
      "Broader Listopia research",
      "Additional relevant list opportunities",
      "More extensive visibility support",
      "Progress monitoring",
      "Detailed completion update",
    ],
    cta: "Choose Standard",
    highlighted: true,
  },
  {
    name: "Extended",
    price: "$179",
    unit: "per book",
    description: "For authors looking for a more extensive visibility campaign.",
    features: [
      "Everything in Standard",
      "Expanded list research",
      "Additional relevant opportunities",
      "Extended monitoring",
      "Multiple progress updates",
      "More detailed visibility reporting",
    ],
    cta: "Discuss Extended",
  },
];

export const NOT_GUARANTEED = [
  "Specific Listopia ranking",
  "Number of votes",
  "Sales",
  "Reviews",
  "Bestseller status",
  "Reader engagement",
  "Specific long-term placement",
  "Goodreads endorsement",
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Are you affiliated with Goodreads?",
    a: "No. I am an independent book visibility specialist. I am not employed by, affiliated with, or an official representative of Goodreads.",
  },
  {
    q: "What exactly am I paying for?",
    a: "You are paying for book research, Listopia research, opportunity identification, visibility support, strategy, monitoring, and communication, depending on the package selected.",
  },
  {
    q: "Can you guarantee that my book will rank highly?",
    a: "No. Listopia is reader-driven, and rankings and votes are not controlled by me.",
  },
  {
    q: "Can you guarantee book sales?",
    a: "No. The service is focused on discovery and visibility. Sales depend on many factors outside my control.",
  },
  {
    q: "Do I need to give you my Goodreads password?",
    a: "No. I will never ask for your Goodreads password or any account login. If anyone claiming to be me asks for it, please do not share it.",
  },
  {
    q: "Is this suitable for any book?",
    a: "The service is designed for already-published books that have a reasonable fit with relevant reader-focused lists. If I don't think your book is a good fit, I'll tell you before you pay.",
  },
  {
    q: "How long does the process take?",
    a: "Timing depends on the package and the book. I'll give you an expected timeframe for your specific book before you commit.",
  },
  {
    q: "Do you work with self-published authors?",
    a: "Yes.",
  },
  {
    q: "Can I ask questions before paying?",
    a: "Yes. Authors are encouraged to contact me before purchasing if they want clarification about the process.",
  },
  {
    q: "What happens after I pay?",
    a: "I confirm your book details and package by email, review the book, and begin researching relevant Listopia opportunities. I then carry out the agreed visibility work and send you an update describing what was done. There are no automatic or guaranteed results — you'll receive a clear account of the work completed.",
  },
  {
    q: "How do I know you're legitimate?",
    a: "I'm an independent service provider. This website sets out my identity, direct contact information, a clear description of the service, pricing, service terms, and client feedback where authors have given permission to share it. You're welcome to email me with any questions before deciding.",
  },
  { q: "Are you a Goodreads employee?", a: "No." },
  { q: "Are you a Goodreads partner?", a: "No. If that ever changes, it will only be stated here once it can be independently verified." },
  { q: "Can I speak with you before paying?", a: "Yes. Email me or use the contact form and I'll reply personally." },
  { q: "Can I see examples of your work?", a: "Genuine case studies and examples are published on the Client Feedback page as authors give permission to share them. You can also ask me directly about the kind of work involved." },
  { q: "Can I verify client testimonials?", a: "Where permission and appropriate information are available, testimonials include the author's name, book, website, or other publicly verifiable information." },
  { q: "What if I don't understand something?", a: "Contact me directly before purchasing. I'd rather explain something twice than have you pay for a service you're unsure about." },
  { q: "Do you guarantee results?", a: "No. Goodreads/Listopia is reader-driven, so rankings, votes, sales and reader response are outside my control." },
];

// Testimonials, case studies, stories and videos live in src/lib/trust.ts
