import { siteConfig } from "@/config/site";

// Verification scaffold only. Phase 01 replaces this page.
export default function Page() {
  return (
    <main className="grid min-h-dvh place-content-center gap-2 p-6">
      <h1 className="text-2xl font-bold">{siteConfig.name}</h1>
      <p className="text-muted-foreground">Project foundation is running.</p>
    </main>
  );
}
