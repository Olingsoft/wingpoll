import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PublicInfoPage } from "@/components/PublicInfoPage";
import { RecordingProgramClient } from "@/components/RecordingProgramClient";
import { RecordingProgramGate } from "@/components/RecordingProgramGate";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "WingPoll Recording Program — Earn KSh for Your Active Time Online",
  description:
    "Earn KSh per hour with the WingPoll Recording Program — stay active on the platform or record your screen with WingPoll Desktop to train AI models. Rewards pay straight to your balance, withdraw via M-Pesa.",
  path: "/recording-program",
  keywords: [
    "WingPoll recording program",
    "earn money online Kenya",
    "get paid for time online",
    "online presence rewards",
    "hourly earnings Kenya",
    "WingPoll earn per hour",
    "WingPoll Desktop",
    "screen recording earn money",
    "Loggy alternative",
    "Loggy3 alternative",
    "apps like Loggy",
  ],
});

export default function RecordingProgramPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Recording Program", path: "/recording-program" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <RecordingProgramGate>
        <PublicInfoPage
        badge="Recording Program"
        title="Get Paid for Your Time on WingPoll"
        subtitle="The WingPoll Recording Program rewards you for staying active on the platform. Keep a session open, interact normally, and earn KSh for every hour of verified online time."
        breadcrumbLabel="Recording Program"
        extraContent={<RecordingProgramClient />}
        ctaTitle="Ready to start recording your earnings?"
        ctaDescription="Create your free WingPoll account, sign in, and your active time starts counting automatically — no task submissions required."
        ctaHref="/register"
        ctaLabel="Create Free Account"
        sections={[
          {
            heading: "How the Recording Program Works",
            paragraphs: [
              "WingPoll records the time you spend actively using the platform — with the page visible and you engaging with it — and converts that time into KSh rewards at the current hourly rate. Rewards are credited automatically to your available balance while you stay online, so you can combine the program with your regular microtasks.",
            ],
            bullets: [
              "Sign in and keep a WingPoll page open and visible.",
              "Interact normally — browse tasks, read guides, or keep the session page active.",
              "Your verified active minutes are converted to KSh and added to your balance automatically.",
              "On WingPoll Desktop, simply sign in with your WingPoll account and keep recording — earnings are tracked automatically.",
            ],
          },
          {
            heading: "What Counts as Recorded Time",
            bullets: [
              "Time spent with a WingPoll page visible and focused in your browser.",
              "Sessions on your dashboard and the Recording Program page.",
              "Regular, natural interaction such as scrolling, clicking, and navigating.",
            ],
          },
          {
            heading: "What Does Not Count",
            bullets: [
              "Time while the tab is hidden, minimized, or your device is asleep.",
              "Idle sessions with no interaction for extended periods.",
              "Automated tools, bots, scripts, or multiple fake accounts.",
            ],
          },
          {
            heading: "Earnings, Rates & Withdrawals",
            paragraphs: [
              "The hourly rate is set by the WingPoll team and may change over time — the live rate is always shown inside your account and on this page when you are signed in. Earnings appear in your transaction history as Online Presence rewards and can be withdrawn via M-Pesa just like task rewards.",
            ],
          },
          {
            heading: "WingPoll Desktop — a Loggy Alternative",
            paragraphs: [
              "If you have been looking for a Loggy alternative, WingPoll Desktop is built for the same idea: record what you do on your computer and get paid for it. The Windows app captures your screen activity as AI training data, while the Recording Program pays you KSh for every verified hour — with payouts sent straight to your M-Pesa. Download it free from the Downloads page, sign in with your WingPoll account, and start recording — verified hours earn KSh automatically.",
            ],
          },
          {
            heading: "Fair Play Rules",
            paragraphs: [
              "The Recording Program is designed for genuine users. Accounts found using bots, auto-clickers, or other manipulation methods may be suspended and unpaid earnings forfeited. If you notice anything unusual with your session timer, contact our support team.",
            ],
          },
        ]}
        />
      </RecordingProgramGate>
    </>
  );
}
