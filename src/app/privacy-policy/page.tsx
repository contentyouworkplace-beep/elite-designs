'use client';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

export default function PrivacyPolicyPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Legal" title="Privacy Policy" highlight="Privacy" description="How we collect, use and protect your personal information." />
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div className="prose prose-invert prose-sm max-w-none space-y-8 text-white/70 leading-relaxed">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-[0.2em] mb-6">Last updated: January 2025</p>
                <p>The Elite Designs ("we", "us", "our") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or contact us.</p>
              </div>
              <div>
                <h2 className="text-white text-xl font-heading font-semibold mb-3">Information We Collect</h2>
                <p>We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or otherwise communicate with us. This may include your name, email address, phone number, and any other information you choose to provide.</p>
              </div>
              <div>
                <h2 className="text-white text-xl font-heading font-semibold mb-3">How We Use Your Information</h2>
                <p>We use the information we collect to respond to your inquiries, provide our interior design services, send you relevant project updates, and improve our services. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.</p>
              </div>
              <div>
                <h2 className="text-white text-xl font-heading font-semibold mb-3">Cookies</h2>
                <p>Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings; however, this may affect certain functionality of our website.</p>
              </div>
              <div>
                <h2 className="text-white text-xl font-heading font-semibold mb-3">Third-Party Links</h2>
                <p>Our website may contain links to third-party websites. We have no control over the content or privacy practices of those sites and encourage you to review their privacy policies.</p>
              </div>
              <div>
                <h2 className="text-white text-xl font-heading font-semibold mb-3">Data Security</h2>
                <p>We implement appropriate technical and organisational security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction.</p>
              </div>
              <div>
                <h2 className="text-white text-xl font-heading font-semibold mb-3">Contact Us</h2>
                <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:info@theelitedesigns.com" className="text-accent hover:underline">info@theelitedesigns.com</a> or call us at <a href="tel:+971503242380" className="text-accent hover:underline">+971 50 324 2380</a>.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
