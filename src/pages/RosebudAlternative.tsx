import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { MessageCircle, Check, X } from "lucide-react";
import { trackCTAClickWhatsApp } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/config/whatsapp";

const RosebudAlternative = () => {
  const waUrl = getWhatsAppUrl();

  const rosebudSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Rosebud Journal Alternative (2026) | GenMyo",
    "description": "Compare Rosebud Journal with The Mirror Project by GenMyo - WhatsApp-native guided reflection after Rosebud retired its free plan.",
    "lastReviewed": "2026-11-03"
  };

  return (
    <Layout>
      <SEO
        title="Rosebud Journal Alternative (2026) - GenMyo"
        description="Looking for a Rosebud alternative after the free plan retired? Compare Rosebud Bloom pricing with The Mirror Project on WhatsApp."
        jsonSchema={rosebudSchema}
      />

      {/* Hero */}
      <section className="bg-gradient-hero section-padding min-h-[50vh] flex items-center justify-center">
        <div className="container-narrow text-center flex flex-col items-center justify-center">
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-6 animate-fade-up">
            Alternative Comparison
          </p>
          <h1 className="heading-display text-foreground mb-8 animate-fade-up delay-100">
            Rosebud Journal Alternative (2026)
          </h1>
          <div className="text-sm text-muted-foreground mb-4 flex justify-center gap-4 animate-fade-up delay-150">
            <span>Last updated: 3 Nov 2026</span>
          </div>
          <p className="text-xs text-muted-foreground mb-8 max-w-xl animate-fade-up delay-150">
            We make The Mirror Project. Here&apos;s when another tool is the better choice.
          </p>

          {/* 2-Sentence Standalone Answer Up Top */}
          <div className="bg-cream rounded-2xl p-6 border border-border/80 text-left max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
            <p className="text-body-large text-foreground font-serif leading-relaxed">
              <strong>If you want guided reflection without installing another journaling app, The Mirror Project by GenMyo runs inside WhatsApp after a short sign-up.</strong> Rosebud remains a strong choice when you want a dedicated AI journal with long-term memory dashboards - note its ongoing free plan was retired on 30 Sep 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Admitting Competitor Strengths */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 text-center">Where Rosebud Excels</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Rosebud is a powerful and beautifully built tool. It is an excellent choice if you want to keep a long-term database of your entries, track your mood on interactive calendars, or map out detailed goal progress with a structured digital dashboard. If you enjoy having a dedicated app icon and visual workspace on your phone or desktop, Rosebud is highly recommended.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 text-center">Why Members Choose The Mirror Project</h2>
          <p className="text-muted-foreground leading-relaxed mb-12">
            The Mirror Project by GenMyo is designed for individuals who find dedicated journaling apps high-maintenance or anxiety-inducing. By moving the conversation into WhatsApp, we eliminate the friction of learning a new interface, notifications, and subscription paywalls. You answer one honest question at a time and leave with clarity in 2 minutes.
          </p>

          {/* Feature Matrix */}
          <div className="bg-white border border-border/80 rounded-3xl overflow-hidden shadow-sm mb-12">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/60 bg-secondary/30">
                  <th className="p-4 md:p-6 text-sm font-semibold uppercase tracking-wider text-foreground">Comparison</th>
                  <th className="p-4 md:p-6 text-sm font-semibold uppercase tracking-wider text-accent">GenMyo (The Mirror Project)</th>
                  <th className="p-4 md:p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Rosebud</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-sm md:text-base">
                <tr>
                  <td className="p-4 md:p-6 font-medium text-foreground">Platform</td>
                  <td className="p-4 md:p-6 text-accent">WhatsApp (Native Chat)</td>
                  <td className="p-4 md:p-6 text-muted-foreground">Web / iOS / Android App</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-medium text-foreground">App Download</td>
                  <td className="p-4 md:p-6 text-accent"><X size={18} className="inline mr-1 text-red-500" /> None</td>
                  <td className="p-4 md:p-6 text-muted-foreground"><Check size={18} className="inline mr-1 text-green-600" /> Required</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-medium text-foreground">Getting started</td>
                  <td className="p-4 md:p-6 text-accent font-semibold">~30-second web sign-up → WhatsApp</td>
                  <td className="p-4 md:p-6 text-muted-foreground">Install app + account</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-medium text-foreground">Pricing (as of 3 Nov 2026)</td>
                  <td className="p-4 md:p-6 text-accent font-semibold">Free to start (Mirror)</td>
                  <td className="p-4 md:p-6 text-muted-foreground">
                    Free plan retired 30 Sep 2026; Bloom ~$12.99/mo or ~$107.99/yr
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
            Sources:{" "}
            <a className="underline" href="https://help.rosebud.app/account/changes-to-the-free-plan" target="_blank" rel="noopener noreferrer">
              Rosebud help - free plan changes
            </a>
            ; Rosebud site Bloom pricing checked 3 Nov 2026. Prices vary by region/store.
          </p>
        </div>
      </section>

      {/* Question H2s */}
      <section className="section-padding bg-cream">
        <div className="container-narrow space-y-10">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Why journal on WhatsApp instead of Rosebud?</h2>
            <p className="text-[#4A463E] leading-relaxed">
              Friction is the single biggest reason self-reflection routines fail. Setting up Rosebud requires installing an application, configuring accounts, and responding to notifications. The Mirror Project by GenMyo utilizes WhatsApp because it is already part of your daily routine. Reflecting requires no new habits-just replying to a message.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Is my data secure on a WhatsApp alternative?</h2>
            <p className="text-[#4A463E] leading-relaxed">
              Yes. All messages are securely processed over Meta's API directly to our servers. We never sell, share, or analyze your reflections for commercial marketing, and unlike raw AI tools, your private entries are completely excluded from foundational model training. You can delete all data at any point by typing <code className="bg-white px-1.5 py-0.5 rounded text-xs font-mono font-bold text-[#B0703E]">DELETE</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-narrow text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-8 leading-tight">
            Try a simpler, app-free reflection.
          </h2>
          <div className="flex flex-col items-center">
            <Link
              to="/join"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium bg-gold text-gold-foreground rounded-full hover:opacity-90 transition-opacity"
            >
              <MessageCircle size={18} />
              Start your reflection →
            </Link>
            <p className="text-xs text-primary-foreground/60 mt-4 leading-relaxed">
              Free · No app download · 30-second sign-up
              <br />
              Your reflections are private. <Link to="/privacy" className="underline hover:text-gold transition-colors font-medium">What we store →</Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RosebudAlternative;
