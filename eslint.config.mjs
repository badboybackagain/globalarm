import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

const restricted = [
  {
    name: "cn",
    message:
      'Use "@/lib/utils". The package default drops our custom text sizes.',
  },
  {
    name: "gsap",
    message: 'Use "@/lib/motion/gsap", where plugins are registered.',
  },
  {
    name: "@gsap/react",
    message: 'Use "@/lib/motion/gsap", where plugins are registered.',
  },
  {
    name: "next/font/google",
    message: "Satoshi is the only approved typeface. See DESIGN.md.",
  },
  ...["motion", "motion/react", "framer-motion"].map((name) => ({
    name,
    message: "GSAP is the approved motion engine. See ANIMATION.md.",
  })),
];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/motion/gsap.ts"],
    rules: { "no-restricted-imports": ["error", { paths: restricted }] },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".claude/**",
    "src/generated/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
