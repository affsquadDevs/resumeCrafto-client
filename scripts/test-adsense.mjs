import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { adSenseBootstrap, isAdSenseProductionBuild } from "../src/lib/adsense.mjs";

const production = {
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_TARGET_ENV: "production",
  VERCEL_PROJECT_ID: "prj_P4pFNuJ3O5x3FjTqx4nZxJyxyZfI",
  VERCEL_DEPLOYMENT_ID: "dpl_test",
};

test("AdSense is enabled only for production builds of the serving Vercel project", () => {
  assert.equal(isAdSenseProductionBuild(production), true);
  assert.equal(isAdSenseProductionBuild({ NODE_ENV: "production" }), false);

  for (const [key, value] of Object.entries({
    VERCEL: undefined,
    VERCEL_ENV: "preview",
    VERCEL_TARGET_ENV: "staging",
    VERCEL_PROJECT_ID: "prj_other",
    VERCEL_DEPLOYMENT_ID: "",
  })) {
    assert.equal(isAdSenseProductionBuild({ ...production, [key]: value }), false, key);
  }
});

test("the bootstrap creates the async publisher tag only on exact HTTPS origins", () => {
  const expectedScript = {
    async: true,
    crossOrigin: "anonymous",
    src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2980943706375055",
  };

  for (const [url, allowed] of [
    ["https://resumecraftor.com/pl/templates", true],
    ["https://www.resumecraftor.com/", true],
    ["http://resumecraftor.com/", false],
    ["https://resumecraftor.com:8443/", false],
    ["https://resumecraftor.com./", false],
    ["https://resumecraftor.com.example/", false],
    ["https://staging.resumecraftor.com/", false],
    ["https://resumecrafto-eleuhas-projects.vercel.app/", false],
    ["http://localhost:3000/", false],
    ["http://127.0.0.1:3000/", false],
    ["http://[::1]:3000/", false],
  ]) {
    const scripts = [];
    runInNewContext(adSenseBootstrap, {
      window: { location: new URL(url) },
      document: {
        createElement(tag) {
          assert.equal(allowed, true, url);
          assert.equal(tag, "script");
          return {};
        },
        head: { appendChild: (script) => scripts.push(script) },
      },
    });
    assert.deepEqual(scripts, allowed ? [expectedScript] : [], url);
  }
});
