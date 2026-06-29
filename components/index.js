/**
 * Component reference — mirrors index.html sections.
 * Import into React/Vite when migrating; styles live in css/components/*.css
 */

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* See index.html — Hero section */}
    </section>
  );
}

export function SocialProof() {
  return (
    <section className="social-proof" aria-label="Customer proof">
      {/* See index.html — SocialProof section */}
    </section>
  );
}

export function FeatureBlockDrift() {
  return (
    <section
      className="feature-block feature-block--drift"
      aria-labelledby="feature-drift-title"
    >
      {/* Layout A: asymmetric product UI */}
    </section>
  );
}

export function FeatureBlockRollout() {
  return (
    <section
      className="feature-block feature-block--rollout"
      aria-labelledby="feature-rollout-title"
    >
      {/* Layout B: editorial steps + metric card */}
    </section>
  );
}

export function Comparison() {
  return (
    <section className="comparison" aria-labelledby="comparison-title">
      {/* Status quo vs Scrapline — offset columns */}
    </section>
  );
}

export function Testimonial() {
  return (
    <section className="testimonial" aria-labelledby="testimonial-title">
      {/* Stat + specific quote */}
    </section>
  );
}

export function Pricing() {
  return (
    <section className="pricing" aria-labelledby="pricing-title">
      {/* Three tiers — Group featured */}
    </section>
  );
}

export function FinalCTA() {
  return (
    <section id="book-walkthrough" className="final-cta" aria-labelledby="final-cta-title">
      {/* Single-field form */}
    </section>
  );
}
