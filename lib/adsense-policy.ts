export const ADSENSE_ORIGIN = "https://fileshrinking.com";

const PRODUCTION_VERCEL_PROJECT_ID = "prj_ImNbPCJmceajXhsFilAMqiCVa5Nr";

export function isAdSenseProductionBuild(env: NodeJS.ProcessEnv): boolean {
  return (
    env.NODE_ENV === "production" &&
    env.VERCEL === "1" &&
    env.VERCEL_ENV === "production" &&
    env.VERCEL_TARGET_ENV === "production" &&
    env.VERCEL_PROJECT_ID === PRODUCTION_VERCEL_PROJECT_ID &&
    env.VERCEL_GIT_COMMIT_REF === "main"
  );
}

export const ADSENSE_PRODUCTION_BUILD =
  process.env.NEXT_PUBLIC_ADSENSE_PRODUCTION_BUILD === "true";

export function canLoadAdSense(): boolean {
  return (
    ADSENSE_PRODUCTION_BUILD &&
    typeof window !== "undefined" &&
    window.location.origin === ADSENSE_ORIGIN
  );
}
