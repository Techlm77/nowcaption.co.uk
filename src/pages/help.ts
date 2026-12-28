// The Help page, and its FAQ as data for search engines.
import { plainText } from "../components/richText";
import * as content from "../content/help";
import { page } from "./layout";

export const help = page("/help/", content, { structuredData: [faqPage()] });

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
