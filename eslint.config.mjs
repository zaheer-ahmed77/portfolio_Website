import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Retired v1 code, excluded until it is deleted from the repo.
    "src/components/cards/**",
    "src/components/layouts/**",
    "src/components/sections/**",
    "src/components/three/**",
    "src/components/ui/**",
    "src/components/index.ts",
    "src/data/about.json",
    "src/data/achivements.json",
    "src/data/skills.ts",
    "src/data/tech_mapping.ts",
    "src/data/user.json",
    "src/lib/templete.ts",
    "design-system/**",
    "update-pdf-title.mjs",
  ]),
]);

export default eslintConfig;
