// Editable trust & social-proof content. Add genuine entries only — empty lists show a
// tasteful placeholder (or hide the section entirely for videos).

export type Testimonial = {
  name: string;
  book: string;
  review: string;
  date: string; // e.g. "March 2026"
  rating?: 1 | 2 | 3 | 4 | 5; // only if the author actually gave one
  website?: string;
  photo?: string; // image URL
  verified?: boolean; // set manually by the site owner only
};
export const TESTIMONIALS: Testimonial[] = [];

export type CaseStudy = {
  cover?: string;
  title: string;
  author: string;
  genre: string;
  objective: string;
  research: string;
  workCompleted: string;
  listsResearched: string[];
  timeline: string;
  progress: string;
  feedback?: string;
  screenshots?: string[];
  links?: { label: string; url: string }[];
};
export const CASE_STUDIES: CaseStudy[] = [];

export type AuthorStory = {
  name: string;
  book: string;
  challenge: string;
  work: string;
  outcome: string; // documented outcomes only
  quote?: string;
  website?: string;
};
export const AUTHOR_STORIES: AuthorStory[] = [];

// Use embed URLs, e.g. https://www.youtube.com/embed/VIDEO_ID or https://player.vimeo.com/video/ID
export const VIDEO_TESTIMONIALS: { title: string; author: string; embedUrl: string }[] = [];

// Fill these in when known. Empty values show "Provided during booking".
export const PAYMENT = {
  provider: "",
  methods: "",
  refundPolicy: "",
  serviceTermsNote: "See the Service Terms page for full details.",
};

// Optional profile fields. Empty values are hidden.
export const PROFILE = {
  photo: "",
  linkedin: "",
  authorWebsite: "",
  businessWebsite: "",
  professionalProfile: "",
  social: [] as { label: string; url: string }[],
};

export const TERMS: { title: string; body: string }[] = [
  { title: "Service description", body: "Rose Ben provides independent Goodreads Listopia visibility support: book review, Listopia research, identification of relevant lists, agreed visibility work, monitoring, and updates." },
  { title: "Pricing", body: "Prices are listed per book on the Pricing page. The price and scope of work are confirmed with you before any payment." },
  { title: "Payment", body: "Payment details are provided directly during the booking process. Work begins once payment and book details are confirmed." },
  { title: "Scope of work", body: "The work included depends on the package selected and is confirmed by email before starting. Anything outside that scope will be discussed and agreed separately." },
  { title: "Expected timeline", body: "An expected timeframe for your specific book is shared before you commit. [Add standard timelines here.]" },
  { title: "Communication", body: "All communication is directly with Rose by email. You will receive an update on the work completed." },
  { title: "Cancellation", body: "[Add your cancellation policy here.]" },
  { title: "Refund policy", body: "[Add your refund policy here.]" },
  { title: "Client responsibilities", body: "Provide accurate book details and a working link to the published book. You will never be asked for your Goodreads password or account access." },
  { title: "No guaranteed results", body: "Goodreads Listopia is reader-driven. Rankings, votes, sales, reviews, bestseller status, reader engagement and long-term placement are not guaranteed." },
  { title: "Goodreads independence", body: "Rose Ben is not affiliated with, employed by, endorsed by, or an official representative of Goodreads. Goodreads and Listopia are trademarks/services of their respective owners." },
  { title: "Intellectual property", body: "You retain all rights to your book and related materials. Your book details are used only to provide the agreed service." },
  { title: "Privacy", body: "Personal information is handled as described on the Privacy page." },
];

export const PRIVACY: { title: string; body: string }[] = [
  { title: "Information collected", body: "When you contact Rose or use the form on this website, the following may be collected: your name, email address, book information (title, author name, link, genre), the contents of your message, and later communication details." },
  { title: "How it is used", body: "This information is used only to respond to your enquiry and, if you choose to proceed, to provide the requested service." },
  { title: "Sharing", body: "Your information is not sold. [Describe any third-party tools used, e.g. email or form providers.]" },
  { title: "Retention", body: "[Describe how long enquiry and client information is kept.]" },
  { title: "Your choices", body: "You can ask for a copy of your information, or ask for it to be corrected or deleted, by emailing roseben.bookgrowth@gmail.com." },
  { title: "Contact", body: "Questions about privacy can be sent to roseben.bookgrowth@gmail.com. [Add business address or other contact details if applicable.]" },
];
