"use client";
import { BusinessPhone } from "@/components/BusinessPhone";
import catalogues from "@/lib/phoenix-v3/catalogues.json";
type Catalogue = keyof typeof catalogues;
import { useEffect, useState, type FormEvent } from "react";
import type { PhoenixLocale, PhoenixProduct } from "@/lib/phoenix-products";
import { phoenixCategories, phoenixProducts } from "@/lib/phoenix-products";

const root = (locale: PhoenixLocale) =>
  locale === "de"
    ? "/de/geraete/phoenix-strength"
    : "/equipment/phoenix-strength";
const text = {
  en: {
    eyebrow: "Phoenix Strength",
    title: "PHOENIX STRENGTH — COMMERCIAL GYM EQUIPMENT",
    intro:
      "L4Gym works with Phoenix Strength to support commercial rig projects, complete gym configurations and selected strength equipment enquiries across Europe and international markets.",
    fitout: "Discuss a Complete Gym Fit-Out",
    rig: "Configure a Commercial Rig",
    categories: "Explore the range",
    quote: "Request a Quote",
    details: "View product",
    model: "Model",
    notice:
      "Specifications, availability, delivery and commercial terms are confirmed individually. Prices are not published.",
  },
  de: {
    eyebrow: "Phoenix Strength",
    title: "PHOENIX STRENGTH — KOMMERZIELLE FITNESSGERÄTE",
    intro:
      "L4Gym arbeitet mit Phoenix Strength zusammen und unterstützt Anfragen zu kommerziellen Rig-Projekten, kompletten Studioausstattungen und ausgewählten Kraftgeräten in Europa und internationalen Märkten.",
    fitout: "Komplette Studioausstattung besprechen",
    rig: "Kommerzielles Rig konfigurieren",
    categories: "Sortiment entdecken",
    quote: "Angebot anfordern",
    details: "Produkt ansehen",
    model: "Modell",
    notice:
      "Spezifikationen, Verfügbarkeit, Lieferung und Konditionen werden individuell bestätigt. Preise werden nicht veröffentlicht.",
  },
};

export function PhoenixLanding({ locale }: { locale: PhoenixLocale }) {
  const t = text[locale];
  const [requestType, setRequestType] = useState("catalogue_request");
  return (
    <>
      <section className="phoenix-hero">
        <div className="shell phoenix-hero-grid">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="lead">{t.intro}</p>
            <div className="button-row">
              <a className="button phoenix-red" href="#enquiry" onClick={() => setRequestType("catalogue_request")}>
                {locale === "de" ? "VOLLSTÄNDIGEN PHOENIX KATALOG ANFORDERN" : "REQUEST FULL PHOENIX CATALOGUE"}
              </a>
              <a className="button phoenix-red" href="#categories">
                {locale === "de" ? "Geräte entdecken" : "Browse Equipment"}
              </a>
              <a
                className="button phoenix-outline"
                href={`${root(locale)}/rigs-racks`}
              >
                {t.rig}
              </a>
              <a className="button phoenix-outline" href="#enquiry" onClick={() => setRequestType("complete_gym_fitout")}>{t.fitout}</a>
              <a className="button phoenix-outline" href="#enquiry" onClick={() => setRequestType("quotation")}>{t.quote}</a>
            </div>
          </div>
          <div className="phoenix-hero-visual">
            <img src={phoenixProducts[0].image} alt={locale === "de" ? "Phoenix Strength kommerzielles Rig-System" : "Phoenix Strength commercial rig system"} />
            <div className="phoenix-hero-card">
              <span>L4GYM × PHOENIX STRENGTH</span>
              <strong>{locale === "de" ? "Rigs zuerst. Ganze Anlagen geplant." : "Rigs first. Complete facilities considered."}</strong>
              <p>{locale === "de" ? "Australische Marke · kommerzielle Fertigung · internationale Anfragen" : "Australian brand · commercial manufacturing · international enquiries"}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="categories">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">{t.categories}</p>
            <h2>
              {locale === "de"
                ? "Vom einzelnen Cage bis zur kompletten Trainingsfläche."
                : "From one cage to a complete training floor."}
            </h2>
          </div>
          <div className="phoenix-category-grid">
            {phoenixCategories.map((c) => (
              <a
                className="phoenix-category"
                key={c.slug}
                href={`${root(locale)}/${c.slug}`}
              >
                <span>{locale === "de" ? c.nameDe : c.name}</span>
                <p>{locale === "de" ? c.descriptionDe : c.description}</p>
                <b>→</b>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section phoenix-featured">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">
              {locale === "de" ? "Ausgewählte Lösungen" : "Selected solutions"}
            </p>
            <h2>
              {locale === "de"
                ? "Kommerziell relevante Produkte für den ersten Schritt."
                : "Commercially relevant equipment for the first conversation."}
            </h2>
          </div>
          <ProductGrid
            locale={locale}
            products={phoenixProducts.filter(
              (p) =>
                p.featured ||
                [
                  "hack-squat-45",
                  "lever-belt-squat",
                  "chest-supported-lever-row",
                  "z4-fid-bench",
                ].includes(p.slug),
            )}
          />
        </div>
      </section>
      <EnquirySection locale={locale} defaultRequestType={requestType} />
      <div className="shell phoenix-notice">
        <p>{t.notice}</p>
      </div>
    </>
  );
}

export function ProductGrid({
  locale,
  products,
}: {
  locale: PhoenixLocale;
  products: PhoenixProduct[];
}) {
  const t = text[locale];
  return (
    <div className="phoenix-products">
      {products.map((p) => (
        <article className="phoenix-product-card" key={p.slug}>
          <a href={`${root(locale)}/products/${p.slug}`}>
            <img
              src={p.image}
              alt={locale === "de" ? p.nameDe || p.name : p.name}
              loading="lazy"
            />
          </a>
          <div>
            <span>
              {p.model
                ? `${t.model}: ${p.model}`
                : locale === "de"
                  ? "Individuell konfiguriert"
                  : "Configured to order"}
            </span>
            <h3>
              <a href={`${root(locale)}/products/${p.slug}`}>
                {locale === "de" ? p.nameDe || p.name : p.name}
              </a>
            </h3>
            <p>{locale === "de" ? p.summaryDe : p.summary}</p>
            <div className="phoenix-card-actions">
              <a href={`${root(locale)}/products/${p.slug}`}>{t.details}</a>
              <a href={`${root(locale)}/products/${p.slug}#enquiry`}>
                {t.quote}
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EnquirySection({
  locale,
  product,
  productInfo,
  catalogue = "full",
  defaultRequestType = "general_equipment_enquiry",
}: {
  locale: PhoenixLocale;
  product?: PhoenixProduct;
  productInfo?: {name: string; model: string};
  catalogue?: Catalogue;
  defaultRequestType?: string;
}) {
  const [intent, setIntent] = useState(defaultRequestType);
  useEffect(() => {
    function syncIntent() {
      if (window.location.hash === "#catalogue") setIntent("catalogue_request");
      if (window.location.hash === "#enquiry") setIntent(defaultRequestType);
    }
    syncIntent();
    window.addEventListener("hashchange", syncIntent);
    return () => window.removeEventListener("hashchange", syncIntent);
  }, [defaultRequestType]);

  return (
    <section className="section phoenix-enquiry" id="enquiry">
      <div className="shell">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">
              {locale === "de" ? "Projektanfrage" : "Project enquiry"}
            </p>
            <h2>
              {product
                ? locale === "de"
                  ? `${product.nameDe || product.name} anfragen`
                  : `Enquire about ${product.name}`
                : locale === "de"
                  ? "Besprechen Sie Ihr Rig oder Ihre komplette Studioausstattung."
                  : "Discuss your rig or complete gym fit-out."}
            </h2>
          </div>
          <p>
            {locale === "de"
              ? "Teilen Sie uns die wichtigsten Projektdaten mit. Das sichere Formular übermittelt eine strukturierte Anfrage direkt an L4Gym."
              : "Share the essential project details. The secure form sends a structured enquiry directly to L4Gym."}
            <br />
            <strong>{locale === "de" ? "Telefon: " : "Phone: "}</strong><BusinessPhone />
          </p>
        </div>
        <div id="catalogue" className="button-row">
          <a className="button phoenix-red" href="#request_type" onClick={() => setIntent("catalogue_request")}>{locale === "de" ? "VOLLSTÄNDIGEN PHOENIX KATALOG ANFORDERN" : "REQUEST FULL PHOENIX CATALOGUE"}</a>
        </div>
        <PhoenixEnquiryForm request={intent} onRequestChange={setIntent} catalogue={catalogue} productInfo={productInfo} locale={locale} product={product} defaultRequestType={defaultRequestType} />
      </div>
    </section>
  );
}

function PhoenixEnquiryForm({
  locale,
  product,
  productInfo,
  request,
  onRequestChange,
  catalogue = "full",
  defaultRequestType,
}: {
  locale: PhoenixLocale;
  request: string;
  onRequestChange: (request: string) => void;
  product?: PhoenixProduct;
  productInfo?: {name: string; model: string};
  catalogue?: Catalogue;
  defaultRequestType: string;
}) {
  const de = locale === "de";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [leadReference, setLeadReference] = useState("");
  const [download, setDownload] = useState<{ href: string; external: boolean } | null>(null);
  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const reference = `L4G-PHX-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const selection = data.get("catalogue_interest");
    const requestedCatalogue = data.get("request_type") === "catalogue_request"
      && typeof selection === "string"
      ? Object.values(catalogues).find(({ filename }) => filename === selection) : null;
    if (requestedCatalogue) {
      data.set("subject", "Phoenix Strength catalogue request: " + requestedCatalogue.filename);
    }
    data.set("lead_reference", reference);
    data.set("source_page", window.location.pathname);
    setDownload(null);
    data.set("submitted_at", new Date().toISOString());
    setStatus("sending");
    try {
      const response = await fetch("/phoenix-enquiry.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(Array.from(data.entries()).map(([key,value])=>[key,String(value)])).toString(),
      });
      if (!response.ok) throw new Error(`Submission failed: ${response.status}`);
      if (requestedCatalogue) {
        setDownload("url" in requestedCatalogue && typeof requestedCatalogue.url === "string"
          ? { href: requestedCatalogue.url, external: true }
          : { href: "/downloads/phoenix/" + requestedCatalogue.filename, external: false });
      }
      form.reset();
      onRequestChange(defaultRequestType);
      setLeadReference(reference);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form id="project-enquiry" className="phoenix-form" name="phoenix-strength-enquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submitEnquiry}>
      <input type="hidden" name="form-name" value="phoenix-strength-enquiry" />
      <input type="hidden" name="lead_source" value="l4gym-phoenix-catalogue" />
      <input type="hidden" name="source_page" value="" />
      <input type="hidden" name="lead_reference" value="" />
      <input type="hidden" name="l4gym_attribution" value="Introduced by L4Gym / Jamie Bevan" />
      <input type="hidden" name="sales_channel" value="l4gym.com" />
      <input type="hidden" name="opportunity_stage" value="new_website_lead" />
      <input type="hidden" name="introduction_status" value="captured_by_l4gym" />
      <input type="hidden" name="commission_status" value="not_yet_applicable" />
      <input type="hidden" name="language" value={locale} />
      <input type="hidden" name="product_name" value={productInfo?.name || product?.name || "Commercial project"} />
      <input type="hidden" name="product_sku" value={productInfo?.model || product?.model || ""} />
      <input type="hidden" name="subject" value="New Phoenix Strength commercial enquiry" data-remove-prefix />
      <p className="form-honeypot" aria-hidden="true"><label>Do not complete this field<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <div>
        <label htmlFor="customer_name">{de ? "Name" : "Name"}</label>
        <input id="customer_name" name="customer_name" required autoComplete="name" />
      </div>
      <div>
        <label htmlFor="company">{de ? "Unternehmen" : "Company"}</label>
        <input id="company" name="company" required autoComplete="organization" />
      </div>
      <div>
        <label htmlFor="email">{de ? "E-Mail" : "Email"}</label>
        <input id="email" name="email" type="email" required />
      </div>
      <div>
        <label htmlFor="request_type">{de ? "Art der Anfrage" : "Enquiry type"}</label>
        <select id="request_type" name="request_type" required value={request} onChange={event => onRequestChange(event.target.value)}>
          <option value="catalogue_request">{de ? "Vollständigen Phoenix Katalog anfordern" : "Request full Phoenix catalogue"}</option>
          <option value="quotation">{de ? "Angebot anfordern" : "Request a quotation"}</option>
          <option value="rig_configuration">{de ? "Kommerzielles Rig konfigurieren" : "Configure a commercial rig"}</option>
          <option value="complete_gym_fitout">{de ? "Komplette Studioausstattung" : "Complete gym fit-out"}</option>
          <option value="product_enquiry">{de ? "Produktanfrage" : "Product enquiry"}</option>
          <option value="distributor_enquiry">{de ? "Vertriebspartneranfrage" : "Distributor enquiry"}</option>
          <option value="general_equipment_enquiry">{de ? "Allgemeine Geräteanfrage" : "General equipment enquiry"}</option>
        </select>
      </div>
      <div>
        <div hidden={request !== "catalogue_request"}><label>{de ? "Gewünschter EU-Katalog" : "EU catalogue"}
          <select name="catalogue_interest" defaultValue={catalogues[catalogue].filename} disabled={request !== "catalogue_request"} required={request === "catalogue_request"}>{Object.entries(catalogues).map(([key, { filename }]) =>
            <option key={key} value={filename}>{key === "full"
              ? (de ? "Vollständiger Phoenix Katalog 2027 (Europa)" : "Full Phoenix catalogue 2027 (Europe)")
              : filename.replace("Phoenix-", "").replace("-Catalogue-2026-EU.pdf", "").replaceAll("-", " ")}</option>)}</select>
        </label></div>
        <label htmlFor="country">{de ? "Land" : "Country"}</label>
        <input id="country" name="country" required />
      </div>
      <div>
        <label htmlFor="timeframe">
          {de ? "Kaufzeitraum" : "Purchasing timeframe"}
        </label>
        <select
          id="timeframe"
          name="purchasing_timeframe"
          required
          defaultValue=""
        >
          <option value="" disabled>
            {de ? "Bitte auswählen" : "Select one"}
          </option>
          <option>
            {de ? "Sofort / bis 3 Monate" : "Immediate / within 3 months"}
          </option>
          <option>{de ? "3 bis 6 Monate" : "3 to 6 months"}</option>
          <option>{de ? "6 bis 12 Monate" : "6 to 12 months"}</option>
          <option>{de ? "Mehr als 12 Monate" : "More than 12 months"}</option>
          <option>{de ? "Erste Planung" : "Early planning"}</option>
        </select>
      </div>
      <div className="full">
        <label htmlFor="interest">
          {de
            ? "Geräte- oder Projektinteresse"
            : "Equipment or project interest"}
        </label>
        <input
          id="interest"
          name="equipment_interest"
          required
          defaultValue={
            productInfo ? productInfo.name : product
              ? `${product.name}${product.model ? ` (${product.model})` : ""}`
              : ""
          }
        />
      </div>
      <div className="full">
        <label htmlFor="requirements">
          {de ? "Anforderungen der Anlage" : "Facility requirements"}
        </label>
        <textarea
          id="requirements"
          name="facility_requirements"
          required
          rows={5}
          placeholder={
            de
              ? "Fläche, Studiotyp, gewünschte Stationen, Nutzerzahl und weitere Anforderungen"
              : "Floor area, facility type, required stations, expected users and other requirements"
          }
        />
      </div>
      <div className="full">
        <label htmlFor="phone">
          {de ? "Telefon / WhatsApp (optional)" : "Phone / WhatsApp (optional)"}
        </label>
        <input id="phone" name="phone_whatsapp" />
      </div>
      <div className="full">
        <label className="consent"><input type="checkbox" name="privacy_consent" value="yes" required /> <span>{de?<>Ich habe die <a href="/de/datenschutz" target="_blank">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung dieser Anfrage zu.</>:<>I have read the <a href="/privacy" target="_blank">Privacy Policy</a> and agree to the processing of my details to handle this enquiry.</>}</span></label>
      </div>
      <div className="full">
        <button className="button primary" type="submit" disabled={status === "sending"}>
          {status==="sending"?(de?"Wird gesendet…":"Sending…"):(de?"Anfrage senden":"Send enquiry")}
        </button>
        <p className="form-note">
          {de
            ? "Ihre Anfrage wird sicher an L4Gym übermittelt. Es erfolgt keine Onlinezahlung."
            : "Your enquiry is submitted securely to L4Gym. No online payment is taken."}
        </p>
        <div className={`form-status ${status}`} role="status" aria-live="polite">{status==="success"&&(de?`Vielen Dank. Ihre Anfrage wurde erfolgreich gesendet. Referenz: ${leadReference}. L4Gym meldet sich direkt bei Ihnen.`:`Thank you. Your enquiry was sent successfully. Reference: ${leadReference}. L4Gym will contact you directly.`)}{status==="error"&&(de?"Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an jamie@l4gym.com.":"Your enquiry could not be sent. Please try again or email jamie@l4gym.com.")}</div>
        {status === "success" && download && <a className="button primary" href={download.href}
          download={!download.external} target={download.external ? "_blank" : undefined}
          rel={download.external ? "noopener noreferrer" : undefined}>{download.external
            ? (de ? "PDF-Katalog öffnen" : "Open PDF catalogue")
            : (de ? "PDF-Katalog herunterladen" : "Download PDF catalogue")}</a>}
      </div>
    </form>
  );
}

export function PhoenixCategoryPage({
  locale,
  slug,
}: {
  locale: PhoenixLocale;
  slug: string;
}) {
  const category = phoenixCategories.find((c) => c.slug === slug);
  if (!category) return null;
  const products = phoenixProducts.filter((p) => p.category === slug);
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <div>
            <p className="eyebrow">Phoenix Strength</p>
            <h1>{locale === "de" ? category.nameDe : category.name}</h1>
          </div>
          <p>
            {locale === "de" ? category.descriptionDe : category.description}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <ProductGrid locale={locale} products={products} />
        </div>
      </section>
      <EnquirySection locale={locale} defaultRequestType={slug === "rigs-racks" ? "rig_configuration" : "quotation"} />
    </>
  );
}

export function PhoenixProductPage({
  locale,
  product,
}: {
  locale: PhoenixLocale;
  product: PhoenixProduct;
}) {
  const de = locale === "de";
  const name = de ? product.nameDe || product.name : product.name;
  const features = de ? product.featuresDe : product.features;
  return (
    <>
      <section className="phoenix-product-hero">
        <div className="shell phoenix-product-layout">
          <div className="phoenix-main-image">
            <img src={product.image} alt={name} />
          </div>
          <div>
            <p className="eyebrow">Phoenix Strength</p>
            <h1>{name}</h1>
            {product.model && (
              <p className="product-model">
                {de ? "Modell" : "Model"}: {product.model}
              </p>
            )}
            <p className="lead">{de ? product.summaryDe : product.summary}</p>
            <div className="button-row">
              <a className="button primary" href="#enquiry">
                {de ? "Angebot anfordern" : "Request a Quote"}
              </a>
              <a
                className="button product-secondary"
                href={`${root(locale)}/${product.category}`}
              >
                {de ? "Kategorie ansehen" : "View category"}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell phoenix-detail-grid">
          <div>
            <p className="eyebrow">
              {de ? "Produktübersicht" : "Product overview"}
            </p>
            <h2>
              {de
                ? "Für kommerzielle Trainingsbereiche."
                : "Designed for commercial training environments."}
            </h2>
            <ul className="phoenix-feature-list">
              {features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          {product.specifications && (
            <div className="phoenix-specs">
              <h3>{de ? "Verifizierte Angaben" : "Verified specifications"}</h3>
              {Object.entries(product.specifications).map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <EnquirySection locale={locale} product={product} defaultRequestType="product_enquiry" />
      <div className="shell phoenix-notice">
        <p>{text[locale].notice}</p>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name,
            sku: product.model,
            image: [product.image],
            description: de ? product.summaryDe : product.summary,
            brand: { "@type": "Brand", name: "Phoenix Strength" },
          }),
        }}
      />
    </>
  );
}
