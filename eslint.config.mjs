import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const noDeepModuleImports = {
  group: ["@/modules/*/*"],
  message: "Import from the module's index.ts, e.g. '@/modules/home'.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [noDeepModuleImports] }],
    },
  },
  // Dependencies point one way: app -> modules -> components -> lib/config.
  {
    files: ["src/{components,config,hooks,lib,types}/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/modules", "@/modules/**", "@/app/**"],
              message: "Shared code must not depend on modules or routes.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/modules/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            noDeepModuleImports,
            {
              group: ["@/app/**"],
              message: "Modules must not depend on routes.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".build/**",
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
