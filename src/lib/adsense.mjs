const productionProjectId = "prj_P4pFNuJ3O5x3FjTqx4nZxJyxyZfI";
const approvedOrigins = ["https://resumecraftor.com", "https://www.resumecraftor.com"];
const adSenseUrl = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2980943706375055";

/** @param {NodeJS.ProcessEnv} env */
export function isAdSenseProductionBuild(env) {
  return env.VERCEL === "1"
    && env.VERCEL_ENV === "production"
    && env.VERCEL_TARGET_ENV === "production"
    && env.VERCEL_PROJECT_ID === productionProjectId
    && /^dpl_[a-zA-Z0-9]+$/.test(env.VERCEL_DEPLOYMENT_ID ?? "");
}

// Prerendered HTML can also be served from a Vercel alias. Check the browser
// origin before creating any external script or triggering a resource hint.
export const adSenseBootstrap = `(() => {
  if (!${JSON.stringify(approvedOrigins)}.includes(window.location.origin)) return;
  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = ${JSON.stringify(adSenseUrl)};
  document.head.appendChild(script);
})();`;
