import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { HOME_FAQS } from "@/lib/home-data";
import { JsonLd } from "@/components/JsonLd";
import {
  buildPageMetadata,
  buildWebPageSchema,
  SITE_URL,
} from "@/lib/seo";

const HOME_TITLE =
  "WingPoll — Online Tasks in Kenya & Microtask Earning Platform";
const HOME_DESCRIPTION =
  "Earn money online in Kenya with WingPoll — complete digital microtasks or record your screen with WingPoll Desktop to train AI models and earn per hour in the Recording Program. Withdraw KSh via M-Pesa.";

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: [
    "online tasks in Kenya",
    "earn rewards online in Kenya",
    "digital assignments",
    "online microtasks",
    "computer skills assignments",
    "digital earning opportunities",
    "M-Pesa microtasks",
    "record screen earn money",
    "screen recording for AI training",
    "AI training data Kenya",
    "WingPoll Desktop",
    "Loggy alternative",
    "Loggy3 alternative",
    "apps like Loggy",
    "screen recording app earn money",
    "get paid to record screen",
    "WingPoll",
  ],
});

export default function HomePage() {
  const webPageSchema = buildWebPageSchema({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: SITE_URL,
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return   (
    <>
      <JsonLd data={[webPageSchema, faqSchema]} />
      <AnnouncementBanner />
      <HomeClient />
    </>
  );
}
