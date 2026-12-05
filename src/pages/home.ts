// The home page: the hero, then each section from content/home.ts, and what search engines are
// told about the app and its FAQ.
import { plainText } from "../components/richText";
import { hero, section } from "../components/section";
import { sectionLinks } from "../components/sectionNav";
import * as content from "../content/home";
import { site } from "../content/site";
import { latest } from "../services/data";
import type { Page } from "./layout";

export const home: Page = {
  path: "/",
  title: content.title,
  description: content.description,
  nav: [...sectionLinks(content.sections), { label: "History", href: "/history/" }],
  main: () => [hero(content.hero), content.sections.map(section)],
  updated: content.updated,
  structuredData: [softwareApplication(), faqPage()],
};

function softwareApplication() {
  const { app } = content;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    url: `${site.url}/`,
    ...app,
    softwareVersion: latest.version,
    dateCreated: "2026-10-11",
    datePublished: latest.iso,
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    downloadUrl: latest.url,
    screenshot: `${site.url}${app.screenshot}`,
    author: { "@type": "Person", name: site.author, url: "https://github.com/Techlm77" },
    sameAs: [site.repo, "https://appimage.github.io/NowCaption/", "https://techlm77.co.uk/nowcaption/"],
  };
}

function faqPage() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.questions.filter((q) => q.schema !== false).map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(q.answer) },
    })),
  };
}
