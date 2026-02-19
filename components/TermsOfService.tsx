
import React from 'react';

const TermsOfService: React.FC = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="view-transition py-24 md:py-40 bg-[#050505] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-[10px] md:text-[11px] mono text-blue-500 uppercase tracking-[0.5em] mb-6 font-black">Operational Terms</h2>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase italic mb-4">
            Terms of <br /><span className="text-gray-600">Service.</span>
          </h1>
          <p className="text-gray-500 mono text-[10px] uppercase tracking-widest font-bold">
            Effective Date: {currentDate}
          </p>
        </div>

        <div className="space-y-12 text-gray-400 leading-relaxed text-sm md:text-base">
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, you must cease use of our digital infrastructure immediately.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">2. Services Description</h2>
            <p>
              OlasTech provides high-performance digital services, including but not limited to: systems architecture, AI automation, eCommerce optimization, strategic consulting, and brand development. All services are governed by specific project agreements in addition to these general terms.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">3. Intellectual Property</h2>
            <p>
              All content featured on this website—including text, graphics, logos, images, code, and layout architecture—is the exclusive intellectual property of <span className="text-white font-bold">OlasTech</span>. Unauthorized reproduction, distribution, or modification of any material is strictly prohibited.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">4. Payments & Refunds</h2>
            <p>
              Payment terms for bespoke engineering and consulting services are outlined in individual service contracts. Unless otherwise specified in a signed agreement, all payments are non-refundable due to the specialized nature of the strategic work performed.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">5. Limitation of Liability</h2>
            <p>
              While we architect systems for maximum performance, digital results can be influenced by external market factors. OlasTech shall not be liable for any indirect, incidental, or consequential losses arising from the use of our services or website.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">6. User Responsibilities</h2>
            <p>
              Users agree to use this website only for lawful purposes. You are prohibited from attempting to breach our security protocols, interfere with system performance, or use our content for competitive intelligence without authorization.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">7. Termination</h2>
            <p>
              We reserve the right to terminate access to our services or digital headquarters at our sole discretion, without notice, for any conduct that we believe violates these Terms of Service or is harmful to our brand interests.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">8. Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of the jurisdiction in which OlasTech operates. Any disputes shall be subject to the exclusive jurisdiction of the local courts.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tight">9. Contact Information</h2>
            <p>
              For inquiries regarding these operational terms, please contact:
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

export default TermsOfService;
