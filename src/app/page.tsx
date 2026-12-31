import type { Metadata } from "next";

import { PageMotion } from "@/components/motion/page-motion";
import { Approach } from "@/components/sections/approach";
import { Closing } from "@/components/sections/closing";
import { Credentials } from "@/components/sections/credentials";
import { Expertise } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import {
  InsightsSection,
  Leadership,
  Objectives,
  SectorsSection,
  Testimonials,
} from "@/components/sections/home-sections";
import { International } from "@/components/sections/international";
import { JsonLd, organizationSchema } from "@/lib/seo/json-ld";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <main id="main">
      <JsonLd data={organizationSchema} />
      <Hero />
      <PageMotion>
        <Credentials />
        <Objectives />
        <Expertise />
        <International />
        <Approach />
        <Leadership />
        <SectorsSection />
        <Testimonials />
        <InsightsSection />
        <Closing />
      </PageMotion>
    </main>
  );
}
