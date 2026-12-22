import assert from "node:assert/strict";
import test from "node:test";
import { getPrivacySafeAnalyticsPage } from "../app/analytics-policy.ts";

test("analytics excludes appointment and API paths", () => {
  assert.equal(getPrivacySafeAnalyticsPage("/book-appointment"), null);
  assert.equal(getPrivacySafeAnalyticsPage("/api/appointments"), null);
});

test("analytics maps condition and article details to non-specific page categories", () => {
  assert.deepEqual(getPrivacySafeAnalyticsPage("/conditions/back-pain"), {
    path: "/conditions/detail",
    title: "Condition information",
  });
  assert.deepEqual(getPrivacySafeAnalyticsPage("/knowledge-centre/understanding-back-discomfort"), {
    path: "/knowledge-centre/article",
    title: "Educational article",
  });
});

test("analytics ignores unknown and malformed paths", () => {
  assert.equal(getPrivacySafeAnalyticsPage("/unknown/path"), null);
  assert.deepEqual(getPrivacySafeAnalyticsPage("/contact/"), {
    path: "/contact",
    title: "Contact",
  });
});
