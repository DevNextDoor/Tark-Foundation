import React from 'react';

export const TermsPage = () => {
  return (
    <div className="bg-tark-bg min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-tark-navy mb-4">Terms &amp; Conditions</h1>
          <div className="mt-4 h-1 w-16 bg-tark-gold rounded-full" />
        </div>

        <div className="prose prose-lg max-w-none text-tark-navy/80 space-y-10">
          {/* Intro */}
          <p className="text-base leading-relaxed">
            Welcome to the official website of TARK Foundation. By accessing this website or
            submitting any form through our platform, you agree to the following terms and conditions.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">1. Accuracy of Information</h2>
            <p className="text-base leading-relaxed">
              By submitting an event registration, membership application or any other form, you
              confirm that the information provided is accurate, complete and truthful to the best of
              your knowledge.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">2. Use of Website</h2>
            <p className="text-base leading-relaxed">
              Visitors are expected to use this website responsibly and refrain from activities that
              may disrupt its functioning, misuse its content or interfere with the experience of
              other users.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">3. Intellectual Property</h2>
            <p className="text-base leading-relaxed mb-3">
              The names, branding, logos, written content and other original materials associated
              with TARK Foundation and its initiatives are intended for organisational use.
            </p>
            <p className="text-base leading-relaxed">
              Unauthorised reproduction, modification, distribution or commercial use of these
              materials without prior permission is not permitted.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">4. Event Participation</h2>
            <p className="text-base leading-relaxed mb-3">
              Participation in TARK Foundation's events and initiatives may be subject to specific
              registration requirements, guidelines and instructions communicated for the respective
              event.
            </p>
            <p className="text-base leading-relaxed">
              Participants are expected to follow the applicable event guidelines.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">5. Changes to Terms</h2>
            <p className="text-base leading-relaxed">
              TARK Foundation reserves the right to update these Terms &amp; Conditions whenever
              necessary. Updated terms will be published on this website.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">6. Contact</h2>
            <p className="text-base leading-relaxed mb-2">
              For questions or clarification regarding these terms, please contact:
            </p>
            <p className="text-base">
              <span className="font-medium text-tark-navy">Email: </span>
              <a
                href="mailto:tarkfoundation.in@gmail.com"
                className="text-tark-gold hover:underline"
              >
                tarkfoundation.in@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
