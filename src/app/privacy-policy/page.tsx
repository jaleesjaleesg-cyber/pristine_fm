import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/templates/LegalPage";
import { company, contact, offices } from "@/content/site";
import { CookieSettingsLink } from "@/components/layout/CookieSettingsLink";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Pristine FM Limited (Company No. 06114073): how we collect, use, store and protect your personal data under the UK GDPR.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  const head = offices[0];
  return (
    <LegalPage
      eyebrow="Data Protection & UK GDPR"
      title="Privacy Policy"
      intro="How Pristine FM Limited collects, uses, stores and protects your personal information when you enquire about or use our K9 security, manned guarding and fire safety services."
      path="/privacy-policy/"
      updated="November 2026"
      aside={
        <dl className="space-y-5 rounded-2xl border border-graphite/10 bg-white p-6 text-sm text-graphite lg:sticky lg:top-28">
          <div>
            <dt className="font-label text-graphite-muted">Data controller</dt>
            <dd className="mt-1 font-semibold">{company.legalName}</dd>
            <dd>
              Company No. {company.companyNumber} ({company.companyJurisdiction})
            </dd>
          </div>
          <div>
            <dt className="font-label text-graphite-muted">Data protection contact</dt>
            <dd className="mt-1">
              <a href={`mailto:${contact.email}`} className="text-steel underline">
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-label text-graphite-muted">24/7 control room</dt>
            <dd className="mt-1">
              <a href={contact.phone.href} className="text-steel underline">
                {contact.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-label text-graphite-muted">Registered &amp; head office</dt>
            <dd className="mt-1">{head.lines.join(", ")}</dd>
          </div>
        </dl>
      }
    >
      <p>
        {company.legalName} (trading as {company.name}, company number {company.companyNumber}) respects your privacy and is
        committed to protecting your personal data in accordance with the UK General Data Protection Regulation (UK GDPR) and
        the Data Protection Act 2018. We are registered with the Information Commissioner’s Office (ICO).
      </p>

      <h2>1. Information we collect</h2>
      <p>
        We only collect personal data that is necessary to respond to your enquiries, survey and protect your sites, and manage
        our commercial relationships:
      </p>
      <ul>
        <li>
          <strong>Enquiry and quote details:</strong> When you submit our <Link href="/contact-us/">Contact form</Link>,{" "}
          <Link href="/get-a-quote/">Get a Quote form</Link>, or short quote form on our service pages, we collect your name,
          phone number, email address (where provided), site address or postcode, the security service required, and any site
          details you include in your message.
        </li>
        <li>
          <strong>Operational and contract records:</strong> When you instruct us to deploy K9 units, manned guarding or fire
          marshals, we record business contact details, keyholder and emergency escalation contacts, site assignment
          instructions, risk assessments, patrol logs, incident reports and billing records.
        </li>
        <li>
          <strong>Phone and email correspondence:</strong> Details shared when you call our 24/7 control room on{" "}
          <a href={contact.phone.href}>{contact.phone.display}</a> or email <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </li>
        <li>
          <strong>Technical and security data:</strong> Standard server logs (IP address, browser type, pages visited) and a
          short-lived, hashed IP rate-limit counter used solely to protect our enquiry forms against automated spam.
        </li>
        <li>
          <strong>Website analytics and advertising data (only with your consent):</strong> If you accept analytics or
          advertising cookies, Google Analytics and Google Ads collect information such as the pages you visit, the device and
          browser you use, your approximate location (from your IP address), how you arrived at our site (for example by
          clicking one of our Google adverts) and whether you sent an enquiry. See section 4.
        </li>
      </ul>

      <h2>2. How and why we use your data (lawful basis)</h2>
      <p>Under the UK GDPR, we rely on the following lawful bases to process personal data:</p>
      <ul>
        <li>
          <strong>Steps prior to entering a contract &amp; contract performance (Article 6(1)(b)):</strong> To reply to your
          enquiry, arrange a free site security assessment, prepare a written quotation, and deliver contracted K9 dog handling,
          static/retail guarding, mobile patrol or fire safety cover.
        </li>
        <li>
          <strong>Legitimate interests (Article 6(1)(f)):</strong> To operate our 24/7 control room, maintain accurate patrol
          and incident records for client sites, coordinate keyholder responses, prevent website spam or abuse, and manage
          ongoing business-to-business client relationships.
        </li>
        <li>
          <strong>Consent (Article 6(1)(a)):</strong> For analytics and advertising cookies and the data they collect. You can
          withdraw consent at any time using “Cookie settings” at the bottom of every page.
        </li>
        <li>
          <strong>Legal and regulatory obligations (Article 6(1)(c)):</strong> To comply with Security Industry Authority (SIA)
          licensing and Approved Contractor standards, the Guard Dogs Act 1975, BS 7858 vetting rules, health and safety
          legislation, and UK tax and accounting laws.
        </li>
      </ul>

      <h2>3. Who we share your information with</h2>
      <p>
        We never sell, rent or trade your personal information to third parties for marketing. We only share data where
        necessary to deliver our services or meet legal obligations:
      </p>
      <ul>
        <li>
          <strong>Our control room and operational teams:</strong> Relevant site contact, access and escalation instructions are
          shared with our 24/7 control room, account managers, and assigned SIA-licensed handlers or security officers deployed
          to your site.
        </li>
        <li>
          <strong>Google (analytics and advertising):</strong> If you consent, Google Ireland Limited and Google LLC process
          website usage data for us through Google Analytics and Google Ads, to measure visits and which adverts lead to
          enquiries. Google may transfer data outside the UK under appropriate safeguards. We do not send Google your name,
          phone number or email address.
        </li>
        <li>
          <strong>IT and hosting processors:</strong> Website enquiries and emails are processed securely through our
          UK/EEA-compliant web hosting and business email infrastructure under data processing agreements.
        </li>
        <li>
          <strong>Emergency services, insurers and regulators:</strong> Where an intrusion, fire or safety incident occurs on
          site, or where required by law, we may share incident logs and contact records with the police, fire and rescue
          services, your nominated keyholders/insurers, the SIA, or the Health and Safety Executive (HSE).
        </li>
      </ul>

      <h2>4. Cookies, analytics and advertising</h2>
      <p>We use a small number of necessary cookies to run the website and remember your cookie choice. With your consent, we also use:</p>
      <ul>
        <li>Google Analytics 4, to understand how many people visit our website, which pages they use and how they found us.</li>
        <li>
          Google Ads conversion measurement, to see whether someone who clicked one of our Google adverts went on to send an
          enquiry, so we only pay for adverts that work.
        </li>
      </ul>
      <p>
        When you first visit, a cookie banner asks for your choice. Until you accept, Google’s tags are not loaded. You can
        accept, reject or choose analytics and advertising separately, and change your mind at any time using{" "}
        <CookieSettingsLink label="Cookie settings" className="text-steel underline" /> at the bottom of every page. Full details
        of each cookie, and how long it lasts, are in our <Link href="/cookie-policy/">Cookie Policy</Link>.
      </p>
      <p>
        Google Analytics data is kept for 14 months and Google Ads click cookies last 90 days. You can also opt out of
        personalised Google adverts at{" "}
        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
          adssettings.google.com
        </a>
        .
      </p>

      <h2>5. How long we keep your data</h2>
      <p>We keep personal data only for as long as needed for the purpose it was collected:</p>
      <ul>
        <li>
          <strong>Website enquiries and quotes (where no contract follows):</strong> Stored securely in our control-room inbox
          for up to 12 months from last contact in case you wish to proceed with a proposal or repeat seasonal cover, after which
          they are deleted.
        </li>
        <li>
          <strong>Client contracts, patrol logs and incident reports:</strong> Retained for 6 years after the end of a contract
          (or 7 years for financial and invoicing records) to comply with UK statutory limitation periods, tax rules and insurance
          requirements.
        </li>
        <li>
          <strong>Anti-spam rate-limit records:</strong> Temporary hashed IP keys generated when submitting an enquiry form
          expire automatically after 1 hour.
        </li>
      </ul>

      <h2>6. How we protect your information</h2>
      <p>
        All pages and form submissions on this website are encrypted using HTTPS/TLS. Access to stored website enquiries and
        control-room systems is restricted to authorised personnel. Operational staff and handlers undergo screening and vetting
        in line with industry standards (BS 7858) and hold valid SIA licences.
      </p>

      <h2>7. Your data protection rights</h2>
      <p>Under UK data protection law, you have the right to:</p>
      <ul>
        <li>Request access to a copy of the personal data we hold about you (a Subject Access Request).</li>
        <li>Request correction of any incomplete or inaccurate data we hold about you.</li>
        <li>Request erasure of your personal data where there is no lawful reason for us to continue keeping it.</li>
        <li>Object to or request the restriction of processing where we rely on legitimate interests.</li>
        <li>Request the transfer of your data to another party where technically applicable.</li>
      </ul>
      <p>
        To exercise any of these rights, please email <a href={`mailto:${contact.email}`}>{contact.email}</a> or write to us at{" "}
        {company.legalName}, {head.lines.join(", ")}. We will respond within one calendar month.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you have any concerns about how we handle your personal data, please contact us first at{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> so we can resolve the matter promptly. You also have the right to
        make a complaint at any time to the UK supervisory authority for data protection, the Information Commissioner’s Office
        (ICO), at{" "}
        <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>{" "}
        or by calling 0303 123 1113.
      </p>
    </LegalPage>
  );
}
