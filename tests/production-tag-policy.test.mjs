import assert from "node:assert/strict";
import { test } from "node:test";
import { isProductionTagBuild } from "../lib/production-tag-policy.ts";

const production = {
  NODE_ENV: "production",
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_TARGET_ENV: "production",
  VERCEL_PROJECT_ID: "prj_ImNbPCJmceajXhsFilAMqiCVa5Nr",
  VERCEL_GIT_COMMIT_REF: "main",
};

test("enables production tags for the FileShrinking production build", () => {
  assert.equal(isProductionTagBuild(production), true);
});

const rejectedBuilds = {
  "local dev": { NODE_ENV: "development" },
  "local production": { NODE_ENV: "production" },
  "local build with a public override": {
    NODE_ENV: "production",
    NEXT_PUBLIC_PRODUCTION_TAGS_ENABLED: "true",
  },
  "branch or PR preview": {
    ...production,
    VERCEL_ENV: "preview",
    VERCEL_TARGET_ENV: "preview",
  },
  "staging target": { ...production, VERCEL_TARGET_ENV: "staging" },
  "unapproved branch": { ...production, VERCEL_GIT_COMMIT_REF: "other" },
  "different project": { ...production, VERCEL_PROJECT_ID: "prj_other" },
  "missing project identity": { ...production, VERCEL_PROJECT_ID: undefined },
};

for (const [name, env] of Object.entries(rejectedBuilds)) {
  test(`disables production tags for ${name}`, () => {
    assert.equal(isProductionTagBuild(env), false);
  });
}
