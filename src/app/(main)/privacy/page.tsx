import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="container max-w-3xl">
        <h1 className="mb-8 text-3xl font-bold text-text">Privacy Policy</h1>

        <div className="space-y-8 text-sm leading-relaxed">
          <section>
            <h2 className="mb-2 text-lg font-semibold text-text">1. Controller</h2>
            <p>
              Nassim Jahnke
              <br />
              Email: contact(at)njahnke.dev
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-text">2. Hosting</h2>
            <p>
              This website is hosted on GitHub Pages (GitHub Inc., USA). When you visit it, GitHub
              processes your IP address and browser information in server logs to deliver and
              secure the site. See the{' '}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Privacy Statement
              </a>
              .
            </p>
            <p className="mt-2">Legal basis: Legitimate interest (Art. 6(1)(f) GDPR).</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-text">3. Cookies and Tracking</h2>
            <p>This website does not use cookies, analytics, or tracking.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-text">4. Your Rights</h2>
            <p>
              You have the right to access, rectification, erasure, restriction, and objection
              (Art. 15–21 GDPR) as well as the right to lodge a complaint with a supervisory
              authority (Art. 77 GDPR).
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
