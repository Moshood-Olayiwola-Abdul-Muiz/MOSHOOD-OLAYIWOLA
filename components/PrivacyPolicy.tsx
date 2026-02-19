
import React from 'react';

const PrivacyPolicy: React.FC = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="view-transition py-24 md:py-40 bg-[#050505] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-[10px] md:text-[11px] mono text-blue-500 uppercase tracking-[0.5em] mb-6 font-black">Legal Protocol</h2>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase italic mb-4">
            Privacy <br /><span className="text-gray-600">Policy.</span>
          </h1>
          <p className="text-gray-500 mono text-[10px] uppercase tracking-widest font-bold">
            Effective Date: {currentDate}
          </p>
        </div>

        <div className="space-y-12 text-gray-400 leading-relaxed text-sm md:text-base">
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">1. Introduction</h2>
            <p>
              This website is owned and operated by <span className="text-white font-bold">OlasTech</span> (AbdulMuiz Olayiwola Moshood). We are committed to protecting the privacy and security of our visitors and clients. This policy outlines how we collect, use, and safeguard your personal information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">2. Information We Collect</h2>
            <p>We may collect the following types of information when you interact with our digital headquarters:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Identity Data: Name and business title.</li>
              <li>Contact Data: Email address and phone number.</li>
              <li>Operational Data: Business details and project requirements.</li>
              <li>Communication Data: Messages submitted through our strategy chat or contact forms.</li>
              <li>Technical Data: IP address, browser type, device information, and cookie data.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">3. How We Use Information</h2>
            <p>Your data is processed to maintain high-frequency operational standards, including:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Responding to strategic inquiries and project briefs.</li>
              <li>Providing and architecting requested services.</li>
              <li>Improving website performance and user experience.</li>
              <li>Communicating regarding service updates or technical protocols.</li>
              <li>Marketing and growth insights (where applicable and permitted).</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">4. Data Protection & Security</h2>
            <p>
              We implement rigorous technical and organizational security measures to protect your personal data against unauthorized access, alteration, or destruction. We treat your data with the same precision we apply to our systems architecture.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">5. Cookies & Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to analyze traffic patterns, optimize performance, and understand how users interact with our infrastructure. You can manage your cookie preferences through your browser settings.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">6. Third-Party Services</h2>
            <p>
              Limited data may be processed by trusted third-party service providers (e.g., Google Analytics, hosting providers, and communication tools) to facilitate our operations. These parties are obligated to maintain data confidentiality.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">7. User Rights</h2>
            <p>You maintain the following rights regarding your data:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>The right to request access to the personal data we hold.</li>
              <li>The right to request correction of inaccurate information.</li>
              <li>The right to request deletion of your data from our active nodes.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">8. Contact Information</h2>
            <p>
              For any privacy-related concerns or data requests, please contact the operational headquarters at:
              <br />
              <a href="mailto:contact.officialolastech@gmail.com" className="text-blue-500 font-bold hover:text-white transition-colors">
                contact.officialolastech@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
