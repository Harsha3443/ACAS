import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from './siteContent';

/*
 * Legal documents for the website.
 * These are written to match how this website actually works (what it collects, which
 * third parties it loads, what it stores in the browser). They are a starting point and
 * should be reviewed by a qualified legal adviser before relying on them.
 */

export type LegalDocumentKey = 'privacy' | 'terms' | 'cookies';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export interface LegalDocument {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

const LAST_UPDATED = '16 December 2026';
const NAME = COMPANY_INFO.brandFull;
const ABN = COMPANY_INFO.abn.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, '$1 $2 $3 $4');

const ContactBlock = () => (
  <address className="not-italic">
    <p>
      {NAME}
      <br />
      ABN {ABN}
      <br />
      {COMPANY_INFO.addressFull}
      <br />
      Email: <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
      <br />
      Phone: <a href="tel:0414555144">{COMPANY_INFO.phones[0]}</a> or{' '}
      <a href="tel:0452576050">{COMPANY_INFO.phones[1]}</a>
    </p>
  </address>
);

/* ─────────────────────────── Privacy Policy ─────────────────────────── */

const privacy: LegalDocument = {
  title: 'Privacy Policy',
  lastUpdated: LAST_UPDATED,
  intro: `This policy explains how ${NAME} collects, uses, stores and discloses personal information, and how you can access or correct it or make a complaint.`,
  sections: [
    {
      id: 'about',
      title: 'About this policy',
      body: (
        <>
          <p>
            In this policy, “we”, “us” and “our” refer to {NAME} (ABN {ABN}), an electrical and
            renewable energy business based in Hallam, Victoria. We handle personal information in
            line with the Australian Privacy Principles (APPs) in the <em>Privacy Act 1988</em> (Cth).
          </p>
          <p>
            This policy applies to personal information we collect through this website and when you
            contact us by phone or email.
          </p>
        </>
      ),
    },
    {
      id: 'information-we-collect',
      title: 'Information we collect',
      body: (
        <>
          <p>We collect only the information we need to respond to you and provide our services. This may include:</p>
          <ul>
            <li>
              <strong>Quote and booking enquiries:</strong> your full name, email address, phone number,
              suburb or postcode, the services you are interested in, your preferred date and any
              project details you choose to give us.
            </li>
            <li>
              <strong>Reviews:</strong> your first and last name, star rating and comments.
            </li>
            <li>
              <strong>Phone and email:</strong> any information you give us when you call or write to us,
              such as your property address and details of the work required.
            </li>
            <li>
              <strong>Technical information:</strong> when you visit the website, your browser
              automatically sends information such as your IP address, browser type and the pages you
              request to the services that deliver the website (see “Who we share information with”).
            </li>
          </ul>
          <p>
            You can contact us without identifying yourself, but we may not be able to provide a quote or
            service without your contact details.
          </p>
        </>
      ),
    },
    {
      id: 'how-we-use',
      title: 'How we use your information',
      body: (
        <>
          <p>We use personal information to:</p>
          <ul>
            <li>respond to your enquiry and prepare quotes;</li>
            <li>schedule inspections, installations and other services;</li>
            <li>help you check eligibility for, and apply for, government rebates or subsidies when you ask us to;</li>
            <li>provide, invoice and follow up on the services you engage us for;</li>
            <li>display reviews you choose to submit;</li>
            <li>maintain and improve the website; and</li>
            <li>meet our legal, safety, licensing and compliance obligations.</li>
          </ul>
          <p>We do not sell your personal information.</p>
        </>
      ),
    },
    {
      id: 'sharing',
      title: 'Who we share information with',
      body: (
        <>
          <p>We may disclose personal information to:</p>
          <ul>
            <li>
              service providers who help us run our business and this website, such as website hosting
              and email providers, who may only use it to provide services to us;
            </li>
            <li>
              government departments, rebate program administrators, energy distributors and regulators,
              where this is needed to deliver your job or to process a rebate you have asked us to help with;
            </li>
            <li>suppliers or subcontractors involved in completing your job; and</li>
            <li>anyone else where we are required or authorised to by law.</li>
          </ul>
          <p>
            This website loads its typefaces from Google Fonts, so Google receives your IP address and
            browser information when a page loads. See our <Link to="/cookie-policy">Cookie Policy</Link>{' '}
            for more about third-party services.
          </p>
        </>
      ),
    },
    {
      id: 'overseas',
      title: 'Overseas disclosure',
      body: (
        <p>
          Some of our service providers, including our website hosting and font providers, may store or
          process information on servers located outside Australia, including in the United States. Where
          this happens, we take reasonable steps to ensure the information is handled in a way that is
          consistent with the APPs.
        </p>
      ),
    },
    {
      id: 'security',
      title: 'Storage and security',
      body: (
        <p>
          We take reasonable steps to protect personal information from misuse, interference, loss and
          unauthorised access, modification or disclosure. We keep information only for as long as we need
          it for the purposes described in this policy or as required by law, after which we take reasonable
          steps to destroy or de-identify it. No method of transmission over the internet is completely
          secure, so we cannot guarantee the security of information you send to us online.
        </p>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies',
      body: (
        <p>
          This website uses browser storage to remember your cookie choices. You can read about this, and
          change your choices at any time, in our <Link to="/cookie-policy">Cookie Policy</Link>.
        </p>
      ),
    },
    {
      id: 'access-correction',
      title: 'Accessing and correcting your information',
      body: (
        <p>
          You can ask to access the personal information we hold about you, or ask us to correct it if it is
          inaccurate, out of date or incomplete. Please contact us using the details below. We will respond
          within a reasonable time, and if we refuse a request we will tell you why.
        </p>
      ),
    },
    {
      id: 'complaints',
      title: 'Complaints',
      body: (
        <p>
          If you have a concern about how we have handled your personal information, please contact us first
          so we can try to resolve it. If you are not satisfied with our response, you can contact the Office
          of the Australian Information Commissioner (OAIC) at{' '}
          <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">
            www.oaic.gov.au
          </a>
          .
        </p>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: (
        <p>
          We may update this policy from time to time. The current version will always be published on this
          page, with the date it was last updated.
        </p>
      ),
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <>
          <p>For privacy questions, requests or complaints, contact:</p>
          <ContactBlock />
        </>
      ),
    },
  ],
};

/* ──────────────────────── Terms & Conditions ──────────────────────── */

const terms: LegalDocument = {
  title: 'Terms & Conditions',
  lastUpdated: LAST_UPDATED,
  intro: `These terms govern your use of the ${NAME} website. By using the website, you agree to them.`,
  sections: [
    {
      id: 'about',
      title: 'About these terms',
      body: (
        <p>
          This website is operated by {NAME} (ABN {ABN}), holder of electrical contractor licence{' '}
          {COMPANY_INFO.recLicense.replace(':', '')}. In these terms, “we”, “us” and “our” refer to {NAME},
          and “you” refers to anyone using the website. If you do not agree to these terms, please do not use
          the website.
        </p>
      ),
    },
    {
      id: 'use-of-website',
      title: 'Using the website',
      body: (
        <>
          <p>You agree to use the website only for lawful purposes. You must not:</p>
          <ul>
            <li>submit information that is false, misleading or belongs to someone else;</li>
            <li>interfere with, damage or attempt to gain unauthorised access to the website or its systems; or</li>
            <li>use the website to send spam or any harmful or offensive material.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'information',
      title: 'Information on the website',
      body: (
        <p>
          The content on this website is general information about our services. It is not advice for your
          particular circumstances. We take care to keep it accurate and up to date, but we do not guarantee
          that it is complete or current, and it may change without notice.
        </p>
      ),
    },
    {
      id: 'quotes-bookings',
      title: 'Quotes, pricing and bookings',
      body: (
        <>
          <p>
            Submitting an enquiry or booking request through the website does not create a confirmed booking
            or a contract. A booking is confirmed only when we confirm it with you directly.
          </p>
          <p>
            Prices shown on the website are in Australian dollars and are a guide only. The final price for
            your job will be set out in the quote we provide after assessing your requirements, and any work
            will be carried out on the terms of that quote.
          </p>
        </>
      ),
    },
    {
      id: 'rebates',
      title: 'Government rebates',
      body: (
        <p>
          Government rebates, subsidies and schemes are set and administered by government bodies, and their
          eligibility criteria and amounts can change at any time. We can help you check eligibility and
          prepare an application, but approval is decided by the relevant program administrator and is not
          guaranteed by us.
        </p>
      ),
    },
    {
      id: 'reviews',
      title: 'Reviews you submit',
      body: (
        <p>
          If you submit a review, it must be your own genuine experience. We may decline to publish, or
          remove, reviews that are false, offensive, unlawful or unrelated to our services. By submitting a
          review, you allow us to display it, with your name, on this website.
        </p>
      ),
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual property',
      body: (
        <p>
          The website and its content, including text, images, logos and design, are owned by or licensed to
          us. You may view and print pages for your personal, non-commercial use, but you must not otherwise
          copy, reproduce or distribute the content without our written permission.
        </p>
      ),
    },
    {
      id: 'third-party',
      title: 'Third-party websites and brands',
      body: (
        <p>
          The website may refer or link to third-party websites, products and brands, including the hardware
          manufacturers we work with. We are not responsible for the content or practices of third-party
          websites, and a reference to a brand does not mean that brand endorses us.
        </p>
      ),
    },
    {
      id: 'consumer-law',
      title: 'Australian Consumer Law',
      body: (
        <p>
          Our goods and services come with guarantees that cannot be excluded under the Australian Consumer
          Law. Nothing in these terms excludes, restricts or modifies any right or remedy you have under the
          Australian Consumer Law or any other law that cannot lawfully be excluded.
        </p>
      ),
    },
    {
      id: 'liability',
      title: 'Limitation of liability',
      body: (
        <p>
          To the extent permitted by law, we are not liable for any loss or damage arising from your use of,
          or inability to use, this website or from relying on its content. Where our liability cannot be
          excluded but can be limited, it is limited, at our option, to supplying the relevant services again
          or paying the cost of having them supplied again.
        </p>
      ),
    },
    {
      id: 'privacy',
      title: 'Privacy',
      body: (
        <p>
          Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle personal information
          collected through the website.
        </p>
      ),
    },
    {
      id: 'governing-law',
      title: 'Governing law',
      body: (
        <p>
          These terms are governed by the laws of Victoria, Australia. You submit to the non-exclusive
          jurisdiction of the courts of Victoria.
        </p>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      body: (
        <p>
          We may update these terms from time to time by publishing a new version on this page. Your continued
          use of the website after a change means you accept the updated terms.
        </p>
      ),
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <>
          <p>If you have questions about these terms, contact:</p>
          <ContactBlock />
        </>
      ),
    },
  ],
};

/* ─────────────────────────── Cookie Policy ─────────────────────────── */

const cookies: LegalDocument = {
  title: 'Cookie Policy',
  lastUpdated: LAST_UPDATED,
  intro:
    'This policy explains what cookies and similar technologies this website uses, why, and how you can control them.',
  sections: [
    {
      id: 'what-are-cookies',
      title: 'What cookies are',
      body: (
        <p>
          Cookies are small files that a website stores in your browser. Similar technologies, such as your
          browser’s local storage, work in much the same way. In this policy we call them all “cookies”. They
          can be needed for a website to work, or used for optional purposes such as analytics or advertising.
        </p>
      ),
    },
    {
      id: 'cookies-we-use',
      title: 'Cookies we use',
      body: (
        <>
          <p>We group cookies into three categories. Optional categories are only used with your consent.</p>
          <div className="legal-table" role="region" aria-label="Cookies used on this website" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Name</th>
                  <th scope="col">Purpose</th>
                  <th scope="col">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Category">Strictly necessary</td>
                  <td data-label="Name">
                    <code>acas-cookie-consent</code>
                  </td>
                  <td data-label="Purpose">Local storage that records your cookie choices so we don’t ask again on every visit.</td>
                  <td data-label="Duration">12 months, or until you clear your browser storage</td>
                </tr>
                <tr>
                  <td data-label="Category">Analytics</td>
                  <td data-label="Name">None</td>
                  <td data-label="Purpose">We do not currently use analytics cookies.</td>
                  <td data-label="Duration">—</td>
                </tr>
                <tr>
                  <td data-label="Category">Marketing</td>
                  <td data-label="Name">None</td>
                  <td data-label="Purpose">We do not currently use marketing or advertising cookies.</td>
                  <td data-label="Duration">—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            If we introduce analytics or marketing cookies in future, we will update this policy and only set
            them if you have allowed that category.
          </p>
        </>
      ),
    },
    {
      id: 'third-party',
      title: 'Third-party services',
      body: (
        <p>
          This website loads its typefaces from Google Fonts. When a page loads, your browser requests the
          fonts from Google’s servers, which means Google receives your IP address and browser information.
          Google states that the Google Fonts service does not set cookies. You can read more in{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google’s Privacy Policy
          </a>
          .
        </p>
      ),
    },
    {
      id: 'managing',
      title: 'Managing your choices',
      body: (
        <>
          <p>
            When you first visit, we ask whether you accept optional cookies. You can change your choice at any
            time by selecting “Cookie settings” in the website footer.
          </p>
          <p>
            You can also block or delete cookies and local storage through your browser settings. Blocking
            strictly necessary storage means the website will not remember your choices, and you will be asked
            again on your next visit.
          </p>
        </>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: (
        <p>
          We may update this policy when we change how the website works. The current version will always be
          published on this page, with the date it was last updated.
        </p>
      ),
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <>
          <p>
            If you have questions about this policy, contact us. You can also read our{' '}
            <Link to="/privacy-policy">Privacy Policy</Link>.
          </p>
          <ContactBlock />
        </>
      ),
    },
  ],
};

export const LEGAL_DOCUMENTS: Record<LegalDocumentKey, LegalDocument> = {
  privacy,
  terms,
  cookies,
};
