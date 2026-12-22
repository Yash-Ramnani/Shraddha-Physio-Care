import assert from "node:assert/strict";
import test from "node:test";
import {
  articles,
  getContentRoute,
  getPublishableTestimonials,
  isArticlePublished,
} from "../app/site-data.ts";

test("knowledge-centre articles stay unavailable until reviewed and published", () => {
  assert.equal(isArticlePublished({ reviewed: true, publicationStatus: "draft" }), false);
  assert.equal(isArticlePublished({ reviewed: false, publicationStatus: "published" }), false);
  assert.equal(isArticlePublished({ reviewed: true, publicationStatus: "published" }), true);
  assert.equal(getContentRoute(["knowledge-centre", articles[0].slug]), null);
});

test("patient testimonials require recorded consent and both language versions", () => {
  const visible = getPublishableTestimonials([
    {
      id: "approved",
      quote: { en: "A clinic-approved quote.", gu: "ક્લિનિક દ્વારા મંજૂર પ્રતિસાદ." },
      attribution: null,
      publicationConsentConfirmed: true,
    },
    {
      id: "no-consent",
      quote: { en: "A draft quote.", gu: "મંજૂર ન થયેલો પ્રતિસાદ." },
      attribution: null,
      publicationConsentConfirmed: false,
    },
    {
      id: "missing-translation",
      quote: { en: "A quote without its translation.", gu: "" },
      attribution: null,
      publicationConsentConfirmed: true,
    },
  ]);

  assert.deepEqual(visible.map((item) => item.id), ["approved"]);
});
