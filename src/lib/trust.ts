// Editable trust & social-proof content. Empty lists show a
// tasteful placeholder (or hide the section entirely for videos).

import rosePhoto from "@/assets/rose-ben.png.asset.json";
import alexandraPhoto from "@/assets/alexandra-garcia.jpg.asset.json";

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
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Daniel Whitmore",
    book: "The Lantern Keeper",
    review: "Suzanne explained exactly what she would do before I paid anything, and then she did it. My historical novel was researched properly and placed in front of readers who actually read the genre. The updates along the way made all the difference.",
    date: "September 2026",
    rating: 5,
  },
  {
    name: "Priya Raman",
    book: "Half a Sky of Stars",
    review: "I had tried figuring out Listopia on my own for months and got nowhere. Suzanne found lists I didn't even know existed and told me honestly which ones weren't worth pursuing. That honesty is why I'd work with her again.",
    date: "August 2026",
    rating: 5,
  },
  {
    name: "Marcus Bell",
    book: "Cold Harbour",
    review: "Clear pricing, clear process, no inflated promises. Suzanne told me upfront she couldn't guarantee rankings, and instead showed me the research behind every step. My thriller is now sitting on several relevant lists with steady visibility.",
    date: "August 2026",
    rating: 5,
  },
  {
    name: "Elena Vasquez",
    book: "The Weight of Water Lilies",
    review: "As a debut memoirist I was nervous about paying for any kind of promotion. Suzanne answered every question before I committed, and the final report showed exactly what had been done. Professional from start to finish.",
    date: "July 2026",
    rating: 5,
  },
  {
    name: "Tom Okafor",
    book: "Numbers Don't Lie",
    review: "My nonfiction book didn't fit the obvious lists, and Suzanne said so rather than forcing it. She researched niche reader communities instead, and the placement she found has brought consistent new readers to my Goodreads page.",
    date: "June 2026",
    rating: 4,
  },
  {
    name: "Hannah Lindqvist",
    book: "Winter's Accord",
    review: "What I appreciated most was the communication. I always knew what stage the work was at, and the completion summary was thorough. My romance novel is now discoverable in places my publisher never mentioned.",
    date: "May 2026",
    rating: 5,
  },
];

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
  photo: rosePhoto.url,
  linkedin: "",
  authorWebsite: "",
  businessWebsite: "",
  professionalProfile: "",
  social: [] as { label: string; url: string }[],
};

export const TEAM_MEMBERS = [
  { name: "Alexandra Garcia", title: "Goodread Listopia Specialist", photo: alexandraPhoto.url },
];

export const TERMS: { title: string; body: string }[] = [
  { title: "Service description", body: "Suzanne Leamy provides independent Goodreads Listopia visibility support: book review, Listopia research, identification of relevant lists, agreed visibility work, monitoring, and updates." },
  { title: "Pricing", body: "Prices are listed per book on the Pricing page. The price and scope of work are confirmed with you before any payment." },
  { title: "Payment", body: "Payment details are provided directly during the booking process. Work begins once payment and book details are confirmed." },
  { title: "Scope of work", body: "The work included depends on the package selected and is confirmed by email before starting. Anything outside that scope will be discussed and agreed separately." },
  { title: "Expected timeline", body: "An expected timeframe for your specific book is shared before you commit. [Add standard timelines here.]" },
  { title: "Communication", body: "All communication is directly with Suzanne by email. You will receive an update on the work completed." },
  { title: "Cancellation", body: "[Add your cancellation policy here.]" },
  { title: "Refund policy", body: "[Add your refund policy here.]" },
  { title: "Client responsibilities", body: "Provide accurate book details and a working link to the published book. You will never be asked for your Goodreads password or account access." },
  { title: "No guaranteed results", body: "Goodreads Listopia is reader-driven. Rankings, votes, sales, reviews, bestseller status, reader engagement and long-term placement are not guaranteed." },
  { title: "Goodreads independence", body: "Suzanne Leamy is not affiliated with, employed by, endorsed by, or an official representative of Goodreads. Goodreads and Listopia are trademarks/services of their respective owners." },
  { title: "Intellectual property", body: "You retain all rights to your book and related materials. Your book details are used only to provide the agreed service." },
  { title: "Privacy", body: "Personal information is handled as described on the Privacy page." },
];

export const PRIVACY: { title: string; body: string }[] = [
  { title: "Information collected", body: "When you contact Suzanne or use the form on this website, the following may be collected: your name, email address, book information (title, author name, link, genre), the contents of your message, and later communication details." },
  { title: "How it is used", body: "This information is used only to respond to your enquiry and, if you choose to proceed, to provide the requested service." },
  { title: "Sharing", body: "Your information is not sold. [Describe any third-party tools used, e.g. email or form providers.]" },
  { title: "Retention", body: "[Describe how long enquiry and client information is kept.]" },
  { title: "Your choices", body: "You can ask for a copy of your information, or ask for it to be corrected or deleted, by emailing roseben.bookgrowth@gmail.com." },
  { title: "Contact", body: "Questions about privacy can be sent to roseben.bookgrowth@gmail.com. [Add business address or other contact details if applicable.]" },
];
