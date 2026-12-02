export const PRODUCTION_TAG_ORIGIN = "https://fileshrinking.com";

const PRODUCTION_VERCEL_PROJECT_ID = "prj_ImNbPCJmceajXhsFilAMqiCVa5Nr";

export function isProductionTagBuild(env: NodeJS.ProcessEnv): boolean {
  return (
    env.NODE_ENV === "production" &&
    env.VERCEL === "1" &&
    env.VERCEL_ENV === "production" &&
    env.VERCEL_TARGET_ENV === "production" &&
    env.VERCEL_PROJECT_ID === PRODUCTION_VERCEL_PROJECT_ID &&
    env.VERCEL_GIT_COMMIT_REF === "main"
  );
}

export const PRODUCTION_TAGS_ENABLED =
  process.env.NEXT_PUBLIC_PRODUCTION_TAGS_ENABLED === "true";

export function canLoadProductionTags(): boolean {
  return (
    PRODUCTION_TAGS_ENABLED &&
    typeof window !== "undefined" &&
    window.location.origin === PRODUCTION_TAG_ORIGIN
  );
}
