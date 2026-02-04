
import React from 'react';

const PageWrapper: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="w-full max-w-4xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-8 tracking-tight">{title}</h1>
    <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 text-slate-300 leading-relaxed space-y-6 text-lg">
      {children}
    </div>
  </div>
);

export const AboutPage: React.FC = () => (
  <PageWrapper title="About CopyShield AI">
    <p>
      CopyShield AI was founded with a single mission: to empower content creators with real-time, 
      accurate copyright data. In an era where a single copyright strike can jeopardize years of 
      hard work, we provide the ultimate safety net.
    </p>
    <p>
      Our platform leverages advanced Google Gemini AI models and real-time Search Grounding to 
      identify musical compositions, their owners, and their current licensing status across 
      the world's major social platforms.
    </p>
    <h3 className="text-xl font-bold text-white">Why choose us?</h3>
    <ul className="list-disc pl-6 space-y-2">
      <li>Real-time database queries.</li>
      <li>Specific insights for YouTube, TikTok, and Instagram.</li>
      <li>Clear "Safe for Creation" indicators.</li>
      <li>Verified sources and licensing links.</li>
    </ul>
  </PageWrapper>
);

export const PrivacyPolicyPage: React.FC = () => (
  <PageWrapper title="Privacy Policy">
    <p>Last Updated: May 2024</p>
    <section className="space-y-4">
      <h3 className="text-xl font-bold text-white">1. Data Collection</h3>
      <p>
        CopyShield AI does not store the URLs you analyze or any personal data unless explicitly 
        provided via our contact forms. Your search history is processed in real-time and discarded.
      </p>
      <h3 className="text-xl font-bold text-white">2. AI Processing</h3>
      <p>
        We use Google Gemini API to process your requests. Data sent to the API is governed by 
        Google's privacy standards for enterprise AI services.
      </p>
      <h3 className="text-xl font-bold text-white">3. Cookies</h3>
      <p>
        We use essential session cookies to ensure the stability of the analysis process. No 
        third-party tracking cookies are used for advertising.
      </p>
    </section>
  </PageWrapper>
);

export const TermsOfServicePage: React.FC = () => (
  <PageWrapper title="Terms of Service">
    <section className="space-y-4">
      <h3 className="text-xl font-bold text-white">1. Acceptance of Terms</h3>
      <p>
        By using CopyShield AI, you agree that the analysis provided is for informational purposes only. 
        It does not constitute legal advice.
      </p>
      <h3 className="text-xl font-bold text-white">2. Accuracy of Information</h3>
      <p>
        While we strive for 100% accuracy, copyright statuses can change rapidly. CopyShield AI 
        is not liable for any copyright strikes, demonetization, or legal actions taken against 
        your content on third-party platforms.
      </p>
      <h3 className="text-xl font-bold text-white">3. Usage Limits</h3>
      <p>
        Free users are subject to rate limiting to ensure fair access for everyone. Systematic 
        scraping or automated use of this tool is strictly prohibited.
      </p>
    </section>
  </PageWrapper>
);

export const ContactPage: React.FC = () => (
  <PageWrapper title="Get in Touch">
    <p>Need support or have a business inquiry? We are here to help.</p>
    <div className="grid md:grid-cols-2 gap-8 mt-8">
      <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
        <h4 className="text-white font-bold mb-2">Email Support</h4>
        <p className="text-indigo-400">support@copyshield.ai</p>
        <p className="text-sm text-slate-500 mt-2">Response time: &lt; 24 hours</p>
      </div>
      <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
        <h4 className="text-white font-bold mb-2">Business Partnerships</h4>
        <p className="text-indigo-400">partners@copyshield.ai</p>
        <p className="text-sm text-slate-500 mt-2">API licensing & enterprise plans</p>
      </div>
    </div>
    <div className="mt-8">
      <h3 className="text-xl font-bold text-white mb-4">Send a Message</h3>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid md:grid-cols-2 gap-4">
          <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors" />
          <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors" />
        </div>
        <textarea placeholder="Your message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"></textarea>
        <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all">Send Message</button>
      </form>
    </div>
  </PageWrapper>
);
