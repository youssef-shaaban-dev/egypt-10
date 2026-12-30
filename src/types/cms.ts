export interface EditorialMedia {
  src: string;
  alt: string;
  caption?: string;
}

export interface ItineraryDay {
  id: string;
  dayNumber: number;
  dayCode: string; // e.g. "Day 01"
  location: string;
  region: "Lower Egypt" | "Upper Egypt" | "The Nile" | "Departure";
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stay: string;
  meals: string;
  privateAccessNote?: string;
  image: EditorialMedia;
}

export interface DifferencePillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
}

export interface TrustCredential {
  value: string;
  label: string;
}

export interface ExperienceChapter {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  details: string[];
  image: EditorialMedia;
}

export interface TravelGuideSection {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  keyPoints: { label: string; detail: string }[];
}

export interface FaqItem {
  id: string;
  category: "Planning" | "Nile Sailing" | "Logistics" | "Private Access";
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: "Architecture" | "The Nile" | "Culinary" | "Field Notes";
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: string;
  image: EditorialMedia;
  body: string[];
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyDocumentData {
  slug: string;
  kicker: string;
  title: string;
  effectiveDate: string;
  summary: string;
  sections: PolicySection[];
}
