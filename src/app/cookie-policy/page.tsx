import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/templates/LegalPage";
import { company, contact } from "@/content/site";
import { CookieSettingsLink } from "@/components/layout/CookieSettingsLink";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Which cookies the Pristine FM website uses, why, and how to change your choice at any time.",
  path: "/cookie-policy/",
});

function Table({ rows }: { rows: [string, string, string, string][] }) {
  return (
    <div className="pfm-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Cookie</th>
            <th scope="col">Set by</th>
            <th scope="col">Purpose</th>
            <th scope="col">Lasts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td>
                <code>{r[0]}</code>
              </td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CookiePage() {
  return (
    <LegalPage
      eyebrow="Cookies & PECR"
      title="Cookie Policy"
      intro="Which cookies this website uses, why, and how to change your choice at any time."
      path="/cookie-policy/"
      updated="December 2026"
    >
      <p>
        Cookies are small text files stored in your browser. This website is run by {company.legalName} (company number{" "}
        {company.companyNumber}). We only use cookies that are needed to run the site, unless you agree to analytics or
        advertising cookies in our cookie banner.
      </p>

      <h2>Change your choice</h2>
      <p>
        You can accept, reject or change your choice at any time:{" "}
        <CookieSettingsLink label="open cookie settings" className="text-steel underline" />. You can also use the “Cookie
        settings” link at the bottom of every page. If you reject cookies, no Google Analytics or Google Ads cookies are
        stored on your device; Google receives only cookieless, anonymous measurement signals with ad data redaction enabled.
      </p>

      <h2>1. Necessary cookies (always on)</h2>
      <p>These keep the website working and cannot be switched off. They do not track you across other websites.</p>
      <Table rows={[["pfm_consent", company.name, "Remembers your cookie choice so we do not ask on every page.", "6 months"]]} />
      <p>
        When you send an enquiry form, we also keep a one-time marker in your browser’s session storage (not a cookie) so the
        thank-you page records the enquiry once. It holds a random reference, not your details, and is deleted as soon as the
        thank-you page opens.
      </p>

      <h2>2. Analytics cookies (only if you agree)</h2>
      <p>
        We use Google Analytics 4 to understand how many people visit, which pages they use and how they found us. Google
        provides this service to us as a data processor.
      </p>
      <Table
        rows={[
          ["_ga", "Google Analytics", "Tells visits apart using a random ID.", "2 years"],
          ["_ga_<ID>", "Google Analytics", "Keeps track of the current visit.", "2 years"],
        ]}
      />

      <h2>3. Advertising cookies (only if you agree)</h2>
      <p>
        We use Google Ads to show adverts on Google Search. These cookies tell us whether someone who clicked one of our adverts
        went on to send an enquiry, so we can stop paying for adverts that do not work.
      </p>
      <Table
        rows={[
          ["_gcl_au", "Google Ads", "Links visits to advert clicks for conversion measurement.", "90 days"],
          ["_gcl_aw", "Google Ads", "Stores the click ID when you arrive from one of our adverts.", "90 days"],
        ]}
      />
      <p>
        Google may also use cookies on its own websites (for example google.com) under its own policy. Read{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          how Google uses information from sites that use its services
        </a>
        .
      </p>

      <h2>4. Other ways to control cookies</h2>
      <p>
        Most browsers let you block or delete cookies in their settings. Blocking necessary cookies may stop parts of the site,
        such as the enquiry forms, from working properly.
      </p>

      <h2>5. More information</h2>
      <p>
        Our <Link href="/privacy-policy/">Privacy Policy</Link> explains how we handle personal data. Questions: email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    </LegalPage>
  );
}
