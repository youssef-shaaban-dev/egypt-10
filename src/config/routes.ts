export const ROUTES = {
  HOME: "/",
  OUR_STORY: "/our-story",
  THE_JOURNEY: "/10-day-egypt-tour",
  THE_EXPERIENCE: "/egypt-travel-experience",
  TRAVEL_GUIDE: "/egypt-travel-guide",
  BLOG: "/blog",
  CONTACT: "/contact-us",
  PRIVACY_POLICY: "/privacy-policy",
  TERMS_AND_CONDITIONS: "/terms-and-conditions",
  PAYMENT_AND_CANCELLATION: "/payment-and-cancellation-policy",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export interface NavItem {
  label: string;
  href: AppRoute;
  description?: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Our Story", href: ROUTES.OUR_STORY },
  { label: "The Journey", href: ROUTES.THE_JOURNEY },
  { label: "The Experience", href: ROUTES.THE_EXPERIENCE },
  { label: "Travel Guide", href: ROUTES.TRAVEL_GUIDE },
  { label: "Blog", href: ROUTES.BLOG },
] as const;

export const FOOTER_DISCOVER_LINKS: readonly NavItem[] = [
  { label: "Home", href: ROUTES.HOME },
  { label: "Our Story", href: ROUTES.OUR_STORY },
  { label: "The Journey", href: ROUTES.THE_JOURNEY },
  { label: "The Experience", href: ROUTES.THE_EXPERIENCE },
  { label: "Travel Guide", href: ROUTES.TRAVEL_GUIDE },
  { label: "Blog", href: ROUTES.BLOG },
  { label: "Contact Us", href: ROUTES.CONTACT },
] as const;

export const FOOTER_POLICY_LINKS: readonly NavItem[] = [
  { label: "Privacy Policy", href: ROUTES.PRIVACY_POLICY },
  { label: "Terms & Conditions", href: ROUTES.TERMS_AND_CONDITIONS },
  {
    label: "Payment & Cancellation Policy",
    href: ROUTES.PAYMENT_AND_CANCELLATION,
  },
] as const;
