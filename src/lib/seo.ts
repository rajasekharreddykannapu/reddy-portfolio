import { profile } from "@/lib/resume";

export const siteUrl = "https://krajasekharreddy.com";

export const siteName = profile.name;

export const defaultTitle = `${profile.name} — ${profile.designation}`;

export const titleTemplate = `%s · ${profile.name}`;

export const homeDescription =
  "Principal Engineering Manager · AI Builder · Endurance Runner. Building intelligent systems at Kenyt.AI and going the extra mile on the road.";

export const runningDescription =
  "Personal running journal — Road to Mumbai, race archive, live Strava stats, and training notes from Kannapu Rajasekhar Reddy.";

export const learningDescription =
  "Daily reading OS for .NET, Azure, Angular, Elastic, and AI product engineering — field notes from the desk.";

export const sameAs = [profile.linkedin, profile.github, profile.instagram].filter(
  (url): url is string => Boolean(url),
);

export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name} — ${profile.designation}`,
};

export const runningOgImage = {
  url: "/running/photos/nmdc-finish.jpg",
  width: 1200,
  height: 800,
  alt: "NMDC Hyderabad Half Marathon finish",
};

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: profile.email,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs,
    worksFor: {
      "@type": "Organization",
      name: "Kenyt.AI",
    },
    description: homeDescription,
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: homeDescription,
    author: {
      "@type": "Person",
      name: profile.name,
    },
  };
}
