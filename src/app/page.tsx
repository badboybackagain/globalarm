import type { Metadata } from "next";

import { PageMotion } from "@/components/motion/page-motion";
import { Approach } from "@/components/sections/approach";
import { Closing } from "@/components/sections/closing";
import { Expertise } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import { Difference } from "@/components/sections/difference";
import {
  Engagements,
  InsightsSection,
  Objectives,
  SectorsSection,
  Testimonials,
} from "@/components/sections/home-sections";
import { International } from "@/components/sections/international";
import { Leadership } from "@/components/sections/leadership";
import { JsonLd, organizationSchema } from "@/lib/seo/json-ld";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <main id="main">
      <JsonLd data={organizationSchema} />
      <Hero />
      <PageMotion>
        <Leadership />
        <Expertise />
        <Objectives />
        <Difference />
        <International />
        <Engagements />
        <SectorsSection />
        <Approach />
        <Testimonials />
        <InsightsSection />
        <Closing />
      </PageMotion>
    </main>
  );
}
