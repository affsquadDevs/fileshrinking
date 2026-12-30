import assert from "node:assert/strict";
import { test } from "node:test";
import {
  agreesWithAutoAdsConsentMode,
  hasReturningAutoAdsConsent,
  isAutoAdsArticle,
  isAutoAdsRegion,
} from "../lib/auto-ads-eligibility.ts";

const returning = {
  cmpId: 300, cmpStatus: "loaded", gdprApplies: true, tcString: "mock_returning_tc_string",
  eventStatus: "tcloaded", purposeOneTreatment: false,
  purpose: { consents: { 1: true, 3: true, 4: true }, legitimateInterests: { 2: true, 7: true, 9: true, 10: true } },
  vendor: { consents: { 755: true }, legitimateInterests: { 755: true } },
};

test("only listed editorial paths and verified regional codes qualify", () => {
  const origin = "https://fileshrinking.com";
  const slug = "/blog/how-to-choose-video-resolution-and-fps-for-smaller-files";
  for (const prefix of ["", "/de", "/es", "/fr", "/it", "/pl", "/pt", "/uk"]) {
    assert.equal(isAutoAdsArticle(new URL(prefix + slug, origin)), true);
  }
  for (const path of ["/blog", "/en" + slug, "/pdf-compressor", "/privacy-policy", "/blog/another-post", slug + "?fctype=gdpr"]) {
    assert.equal(isAutoAdsArticle(new URL(path, origin)), false);
  }
  for (const country of ["PL", "GB", "CH", "NO"]) assert.equal(isAutoAdsRegion(country), true);
  for (const country of [null, "", "UK", "US", "XX", "PL,US"]) assert.equal(isAutoAdsRegion(country), false);
});

test("returning Google consent requires actual grants and allowed legal bases", () => {
  assert.equal(hasReturningAutoAdsConsent(returning), true);
  for (const patch of [
    { eventStatus: "useractioncomplete" },
    { eventStatus: "cmpuishown" },
    { gdprApplies: undefined },
    { cmpId: 11 },
    { tcString: " " },
    { purposeOneTreatment: true },
    { vendor: { consents: { 755: false } } },
    { purpose: { ...returning.purpose, consents: { 1: false, 3: true, 4: true } } },
    { publisher: { restrictions: { 1: { 755: 0 } } } },
    { publisher: { restrictions: { 2: { 755: 1 } } } },
  ]) {
    assert.equal(hasReturningAutoAdsConsent({ ...returning, ...patch }), false);
  }
  assert.equal(hasReturningAutoAdsConsent(null), false);
});

test("the documented Purpose 1 mapping requires an active site veto for Analytics refusal", () => {
  const adsOnly = {
    adStoragePurposeConsentStatus: 1,
    adUserDataPurposeConsentStatus: 1,
    adPersonalizationPurposeConsentStatus: 1,
    analyticsStoragePurposeConsentStatus: 2,
  };
  assert.equal(agreesWithAutoAdsConsentMode(adsOnly, false), true);
  assert.equal(agreesWithAutoAdsConsentMode(adsOnly, true), false);
  const mappedGrant = { ...adsOnly, analyticsStoragePurposeConsentStatus: 1 };
  assert.equal(agreesWithAutoAdsConsentMode(mappedGrant, false), false);
  assert.equal(agreesWithAutoAdsConsentMode(mappedGrant, false, true), true);
  assert.equal(agreesWithAutoAdsConsentMode({ ...mappedGrant, adUserDataPurposeConsentStatus: 2 }, false, true), false);
  for (const unknown of [undefined, 0, 3, 4]) {
    assert.equal(agreesWithAutoAdsConsentMode({ ...adsOnly, analyticsStoragePurposeConsentStatus: unknown }, false, true), false);
  }
  assert.equal(agreesWithAutoAdsConsentMode({ ...adsOnly, adStoragePurposeConsentStatus: 0 }, false), false);
  assert.equal(agreesWithAutoAdsConsentMode(undefined, false), false);
});
