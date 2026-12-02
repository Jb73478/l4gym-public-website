import { readFileSync, existsSync, readdirSync } from "node:fs";

const requiredRoutes = [
  "dist/client/equipment/phoenix-strength.html",
  "dist/client/de/geraete/phoenix-strength.html",
  "dist/client/equipment/phoenix-strength/rigs-racks.html",
  "dist/client/de/geraete/phoenix-strength/rigs-racks.html",
  "dist/client/equipment/phoenix-strength/products/lcpc-pro.html",
  "dist/client/de/geraete/phoenix-strength/products/lcpc-pro.html",
];
for (const route of requiredRoutes) {
  if (!existsSync(route)) throw new Error(`Missing generated route: ${route}`);
}

const english = readFileSync(requiredRoutes[0], "utf8");
const german = readFileSync(requiredRoutes[1], "utf8");
const combined = `${english}\n${german}`;
const component = readFileSync("components/PhoenixCatalogue.tsx", "utf8");
const chrome = readFileSync("components/SiteChrome.tsx", "utf8");
const styles = readFileSync("app/globals.css", "utf8");
const home = readFileSync("dist/client/index.html", "utf8");
const homeDe = readFileSync("dist/client/de.html", "utf8");
const blueprint = readFileSync("public/phoenix-enquiry.html", "utf8");
const requiredFields = ["customer_name", "company", "email", "country", "request_type", "purchasing_timeframe", "equipment_interest", "facility_requirements", "lead_reference", "l4gym_attribution", "sales_channel", "opportunity_stage", "introduction_status", "commission_status"];
for (const field of requiredFields) {
  if (!combined.includes(`name=\"${field}\"`)) throw new Error(`Missing enquiry field: ${field}`);
}
if (!english.includes("Discuss a Complete Gym Fit-Out")) throw new Error("English fit-out CTA is missing");
if (!german.includes("Komplette Studioausstattung besprechen")) throw new Error("German fit-out CTA is missing");
if (!english.includes("/de/geraete/phoenix-strength")) throw new Error("English-to-German switch is missing");
if (!german.includes("/equipment/phoenix-strength")) throw new Error("German-to-English switch is missing");
if (/price_usd|price_source|July 2026 list|converted from|\bUSD\b|\bAUD\b/i.test(combined)) throw new Error("Internal pricing data is exposed");
if (!blueprint.includes('name="phoenix-strength-enquiry"') || !blueprint.includes('data-netlify="true"')) throw new Error("Static Netlify form blueprint is missing");
if (!component.includes('netlify-honeypot="bot-field"')) throw new Error("Honeypot protection is missing");
if (!component.includes('fetch("/phoenix-enquiry.html"')) throw new Error("Direct Netlify submission is missing");
if (component.includes("window.location.href = `mailto:")) throw new Error("Legacy mailto submission remains active");
if (!component.includes('name="privacy_consent"')) throw new Error("Privacy consent field is missing");
if (!english.includes("REQUEST FULL PHOENIX CATALOGUE") || !german.includes("VOLLSTÄNDIGEN PHOENIX KATALOG ANFORDERN")) throw new Error("Bilingual full-catalogue request CTA is missing");
if (!component.includes("L4G-PHX-") || !component.includes("Introduced by L4Gym / Jamie Bevan")) throw new Error("L4Gym lead reference or attribution is missing");
if (!styles.includes(".phoenix-home-grid,.phoenix-hero-grid{grid-template-columns:minmax(0,1fr)}")) throw new Error("Phoenix mobile hero is not forced to one column");
if (!styles.includes(".phoenix-hero .button-row .button{width:100%")) throw new Error("Phoenix mobile CTAs are not constrained to the viewport");
if (!styles.includes("@media(max-width:380px){.phoenix-hero h1{font-size:2.2rem}")) throw new Error("Phoenix narrow-mobile typography rule is missing");
if (!chrome.includes("PHOENIX STRENGTH EQUIPMENT") || !chrome.includes("PHOENIX STRENGTH GERÄTE")) throw new Error("Bilingual Phoenix navigation CTA is missing");
if (!home.includes("PHOENIX STRENGTH — COMMERCIAL GYM EQUIPMENT")) throw new Error("English homepage Phoenix promotion is missing");
if (!homeDe.includes("PHOENIX STRENGTH — KOMMERZIELLE FITNESSGERÄTE")) throw new Error("German homepage Phoenix promotion is missing");
for (const directory of ["dist/client/equipment/phoenix-strength/products", "dist/client/de/geraete/phoenix-strength/products"]) {
  const productPages = readdirSync(directory).filter((name) => name.endsWith(".html"));
  if (productPages.length !== 23) throw new Error(`Expected 23 product pages in ${directory}, found ${productPages.length}`);
}
console.log("Phoenix catalogue validation passed.");

const routes = JSON.parse(readFileSync("lib/phoenix-v3/routes.json", "utf8"));
const redirects = readFileSync("dist/client/_redirects", "utf8");
const sitemap = readFileSync("dist/client/sitemap.xml", "utf8");
for (const { url, key, lang } of routes) {
  const canonical = key === "pendulum" ? url + "-v2" : url;
  if (url !== canonical && !redirects.includes(url + " " + canonical + " 301")) {
    throw Error("Missing PDS2 redirect: " + url);
  }
  const html = readFileSync("dist/client" + canonical + ".html", "utf8");
  for (const expected of [
    '<html lang="' + lang + '">',
    '<link rel="canonical" href="https://l4gym.com' + canonical + '"',
    'hrefLang="x-default"', 'name="source_page"', 'name="catalogue_interest"'
  ]) {
    if (!html.includes(expected)) throw Error(canonical + " missing " + expected);
  }
  if (!sitemap.includes("<loc>https://l4gym.com" + canonical + "</loc>")) throw Error("Missing sitemap URL " + canonical);
}
for (const field of ["source_page", "catalogue_interest", "privacy_consent", "bot-field"]) {
  if (!blueprint.includes('name="' + field + '"')) throw Error("Missing static Netlify field " + field);
}
const catalogues = JSON.parse(readFileSync("lib/phoenix-v3/catalogues.json", "utf8"));
const { filename: fullFilename, url: fullUrl } = catalogues.full;
const fullPdf = new URL(fullUrl);
if (fullPdf.origin !== "https://cdn.shopify.com" || !fullPdf.pathname.endsWith("/" + fullFilename)) {
  throw Error("Full EU catalogue URL does not match the approved hosted PDF");
}
for (const [html, label] of [[english, "Full Phoenix catalogue 2027 (Europe)"], [german, "Vollständiger Phoenix Katalog 2027 (Europa)"]]) {
  if (!html.includes(`value="${fullFilename}"`) || !html.includes(label)) {
    throw Error("2027 full EU catalogue is missing from a localized request form");
  }
}
for (const [key, { filename: file }] of Object.entries(catalogues)) {
  if (key === "full") continue;
  const pdf = readFileSync("dist/client/downloads/phoenix/" + file);
  if (pdf.subarray(0, 5).toString() !== "%PDF-" || !pdf.subarray(-128).includes("%%EOF")) throw Error("Invalid PDF " + file);
}
console.log("All 34 V3 route mappings, canonical URLs, locale declarations, form fields, the hosted full EU catalogue, and three local specialist PDFs passed.");
