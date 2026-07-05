import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      // Dependencies
      "node_modules/**",

      // Build outputs
      "dist/**",
      "build/**",
      "coverage/**",
      ".next/**",
      "out/**",

      // Cache directories
      ".cache/**",
      ".tmp/**",

      // Generated files
      "**/*.min.js",
      "**/*.bundle.js",

      // Config files
      ".github/**",
      ".vscode/**",

      // Misc
      ".DS_Store",
      "*.log",
      "public/assets/**",

      // Test fixtures
      "fixtures/**",
      "test/fixtures/**",
      "__mocks__/**",
      "tsconfig.json",

      // Public scripts (compiled/vendored, not linted as source)
      "public/**/*.js",
    ],
  },
  {
    rules: {
      // Disable the base rule — it fires incorrectly on TS files alongside
      // @typescript-eslint/no-unused-vars and produces duplicate/wrong reports
      "no-unused-vars": "off",

      // Use the TypeScript-aware version as a warning only
      // (matches original project intent; errors block commits)
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          // Allow unused vars/args if they start with _ (intentionally unused)
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
];

export default eslintConfig;
