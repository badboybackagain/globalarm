import { LegalPage } from "@/components/sections/legal-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "What this website does, and does not do, with your information.",
  path: "/privacy",
});

export default function Page() {
  return (
    <LegalPage
      title="Privacy"
      intro="This website is designed to need very little information about you."
      sections={[
        {
          heading: "The enquiry form",
          body: [
            "The form checks your entries in your own browser. It does not send them to us or store them. If you choose to continue, it opens a message in your email program, which you can edit, send or discard.",
          ],
        },
        {
          heading: "When you email or call",
          body: [
            "We receive what you choose to tell us, along with your email address or phone number. We use it to reply and to discuss your requirement.",
            "Please do not send identity documents, account details or confidential financial records in a first message.",
          ],
        },
        {
          heading: "Cookies and tracking",
          body: [
            "This website does not set advertising or analytics cookies. Its fonts and images are served from the website itself.",
          ],
        },
        {
          heading: "Server records",
          body: [
            "Like most websites, the hosting service may keep short technical records of requests, such as an IP address and the page requested, for security and reliability.",
          ],
        },
        {
          heading: "Links to other websites",
          body: [
            "Our Resources page links to government and news websites. Their own privacy terms apply when you visit them.",
          ],
        },
        {
          heading: "Your questions and requests",
          body: [
            `To ask what information we hold about you, or to have it corrected or deleted, write to ${siteConfig.email}.`,
          ],
        },
      ]}
    />
  );
}
