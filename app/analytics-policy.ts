const staticPages: Record<string, string> = {
  "/": "Home",
  "/about": "About the clinic",
  "/conditions": "Conditions",
  "/treatments": "Treatments",
  "/knowledge-centre": "Knowledge Centre",
  "/gallery": "Clinic gallery",
  "/contact": "Contact",
  "/privacy-policy": "Privacy policy",
};

const detailSections: Record<string, { path: string; title: string }> = {
  conditions: { path: "/conditions/detail", title: "Condition information" },
  treatments: { path: "/treatments/detail", title: "Treatment information" },
  "knowledge-centre": { path: "/knowledge-centre/article", title: "Educational article" },
};

export function getPrivacySafeAnalyticsPage(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const title = staticPages[normalizedPath];
  if (title) return { path: normalizedPath, title };

  const segments = normalizedPath.split("/").filter(Boolean);
  if (segments.length === 2) {
    const section = detailSections[segments[0]];
    if (section) return section;
  }

  return null;
}
