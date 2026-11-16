import React from 'react';

export const PrivacyPolicyPage = () => {
  return (
    <div className="bg-tark-bg min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-tark-navy mb-4">Privacy Policy</h1>
          <p className="text-sm text-gray-500">Last updated: November 2026</p>
          <div className="mt-4 h-1 w-16 bg-tark-gold rounded-full" />
        </div>

        <div className="prose prose-lg max-w-none text-tark-navy/80 space-y-10">
          {/* Intro */}
          <p className="text-base leading-relaxed">
            At TARK Foundation, we respect the privacy of everyone who engages with our initiatives.
            We value the trust participants place in us when sharing their personal information and
            are committed to handling it responsibly.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">1. Information We Collect</h2>
            <p className="text-base leading-relaxed mb-3">
              When you submit an event registration, membership application or other participation
              form, we may collect:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-tark-navy/80 pl-2">
              <li>Full name</li>
              <li>Email address</li>
              <li>Contact number</li>
              <li>Course and class details</li>
              <li>Other relevant information requested through our forms</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">2. How We Use Your Information</h2>
            <p className="text-base leading-relaxed mb-3">The information collected is used for:</p>
            <ul className="list-disc list-inside space-y-2 text-base text-tark-navy/80 pl-2">
              <li>Event registration and delegate management</li>
              <li>Reviewing and processing membership applications</li>
              <li>Communicating event-related announcements and updates</li>
              <li>Issuing certificates and maintaining participation records</li>
              <li>Maintaining internal organisational records</li>
              <li>Sharing information about relevant future events and opportunities</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">3. Information Sharing</h2>
            <p className="text-base leading-relaxed">
              TARK Foundation does not share participants' personal information with external
              organisations or individuals. The information collected is used internally for
              organisational, administrative and event-related purposes.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">4. Data Security</h2>
            <p className="text-base leading-relaxed">
              We take reasonable measures to handle personal information responsibly and protect it
              against unauthorised access, disclosure or misuse.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-semibold text-tark-navy mb-4">5. Contact Us</h2>
            <p className="text-base leading-relaxed mb-2">
              For questions, concerns or requests relating to your personal information, please contact:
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

export default PrivacyPolicyPage;
