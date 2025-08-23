import { useEffect, useRef, useState } from "react";

export default function Home() {
  // Refs for smooth scroll
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

  // UI state
  const [showApply, setShowApply] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Enable native smooth scroll
    document.documentElement.style.scrollBehavior = "smooth";
    return () => (document.documentElement.style.scrollBehavior = "auto");
  }, []);

  const scrollTo = (ref) => ref?.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  // “Submit” handler: opens an email compose with prefilled subject/body
  function handleApplySubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const subject = encodeURIComponent("XO Growth — New Application");
    const body = encodeURIComponent(
      `Name: ${data.name}\nHandle: ${data.handle}\nEmail: ${data.email}\nTier: ${data.tier}\nGoals: ${data.goals || ""}`
    );
    // Mailto works now; we can switch to Formspree/Apps Script later
    window.location.href = `mailto:info@XOGrowth.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setShowApply(false), 900);
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#000", color: "#fff", fontFamily: "ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Helvetica Neue,Noto Sans,Arial" }}>
      {/* NAV */}
      <header style={{ position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.6)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => scrollTo(homeRef)} style={{ all: "unset", cursor: "pointer", letterSpacing: 3, fontWeight: 800 }}>
            <span style={{ color: "#ec4899" }}>XO</span> GROWTH
          </button>
          <nav style={{ display: "flex", gap: 16, color: "#d1d5db", fontSize: 14 }}>
            <button onClick={() => scrollTo(aboutRef)} className="navbtn">About</button>
            <button onClick={() => scrollTo(servicesRef)} className="navbtn">Services</button>
            <button onClick={() => scrollTo(contactRef)} className="navbtn">Contact</button>
            <button onClick={() => setShowApply(true)} className="ctaSmall">Apply</button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section ref={homeRef} id="home" style={{ position: "relative", minHeight: "88vh", display: "grid", placeItems: "center", overflow: "hidden" }}>
        <img src="/mockup1.jpg" alt="XO Growth — Hero" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,.55), rgba(0,0,0,.88))" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h1 style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>Luxury, AI, <span style={{ color: "#ec4899" }}>Growth.</span></h1>
          <p style={{ marginTop: 16, fontSize: 20, color: "#e5e7eb" }}>
            The AI-driven OnlyFans agency for premium creators. We automate outreach, optimize conversions, and scale revenue while keeping your brand luxury.
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setShowApply(true)} className="ctaBig">Get a Free Audit</button>
            <button onClick={() => scrollTo(servicesRef)} className="ctaGhost">See Services</button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section ref={aboutRef} id="about" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center" }}>
          <div style={{ borderRadius: 24, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
            <img src="/mockup2.jpg" alt="XO Growth — About" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16 }}>Why XO Growth</h2>
            <p style={{ color: "#d1d5db", fontSize: 18, lineHeight: 1.6 }}>
              We merge concierge branding with automation. ManyChat DM flows, Buffer scheduling, data-backed offer stacks — with a human closer stepping in only when it truly moves the needle.
            </p>
            <ul style={{ marginTop: 16, color: "#d1d5db", lineHeight: 1.8 }}>
              <li>✨ AI lead-gen + objection filtering</li>
              <li>✨ Luxury brand polish that converts</li>
              <li>✨ Weekly growth sprints + reporting</li>
            </ul>
            <div style={{ marginTop: 20 }}>
              <button onClick={() => setShowApply(true)} className="ctaSmall">Apply in 60s</button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section ref={servicesRef} id="services" style={{ padding: "80px 24px", background: "linear-gradient(to bottom,#000,#0a0a0a,#000)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 24, color: "#ec4899" }}>Services</h2>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {[
              { title: "AI Outreach", desc: "Automated IG/TT DMs, lead capture, CRM sync, handoff to closer." },
              { title: "Luxury Branding", desc: "Visual identity, bio/landing pages, offer stack + upsell flows." },
              { title: "Revenue Ops", desc: "Pricing tests, bundles, churn recovery, KPI-driven experiments." },
            ].map((card) => (
              <div key={card.title} className="card">
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{card.title}</div>
                <div style={{ color: "#d1d5db" }}>{card.desc}</div>
                <button onClick={() => setShowApply(true)} className="link">Get Proposal →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactRef} id="contact" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16 }}>Ready to Scale?</h2>
          <p style={{ color: "#d1d5db" }}>Tap below and tell us about your brand. We’ll reply with a tailored plan.</p>
          <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setShowApply(true)} className="ctaBig">Open Application</button>
            <a href="mailto:info@XOGrowth.com" className="ctaGhost" style={{ display: "inline-block" }}>Email Us</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: 24, textAlign: "center", color: "#9ca3af", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        © {new Date().getFullYear()} XO Growth — info@XOGrowth.com — @XOGrowthAgency
      </footer>

      {/* APPLY MODAL */}
      {showApply && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "grid", placeItems: "center", background: "rgba(0,0,0,0.7)", padding: 16 }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 560, background: "#000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: 20 }}>
            <button onClick={() => setShowApply(false)} className="close">✕</button>
            <h3 style={{ fontSize: 24, fontWeight: 800 }}>Apply to XO Growth</h3>
            {!submitted ? (
              <form onSubmit={handleApplySubmit} style={{ marginTop: 16, display: "grid", gap: 12, textAlign: "left" }}>
                <input name="name" placeholder="Your name" className="input" required />
                <input name="handle" placeholder="Instagram or OnlyFans handle" className="input" required />
                <input type="email" name="email" placeholder="Email" className="input" required />
                <select name="tier" className="input">
                  <option>Starter</option>
                  <option>Growth</option>
                  <option>Elite</option>
                </select>
                <textarea name="goals" placeholder="Biggest growth goal in 30 days" className="input" rows={4} />
                <button className="ctaSmall" type="submit">Submit</button>
                <p style={{ fontSize: 12, color: "#9ca3af" }}>This demo opens your email client with the info. We can switch to Formspree/Apps Script next.</p>
              </form>
            ) : (
              <div style={{ marginTop: 16, textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: "#ec4899" }}>Submitted ✔</div>
                <p style={{ color: "#d1d5db", marginTop: 8 }}>Thanks! We’ll reach out from <b>info@XOGrowth.com</b>.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STYLED BUTTONS (inline classes) */}
      <style jsx>{`
        .navbtn { all: unset; cursor: pointer; }
        .navbtn:hover { color: #fff; }
        .ctaSmall { all: unset; cursor: pointer; padding: 10px 14px; background:#ec4899; border-radius:12px; font-weight:700; }
        .ctaSmall:hover { filter: brightness(1.05); }
        .ctaBig { all: unset; cursor: pointer; padding: 14px 20px; background:#ec4899; border-radius:14px; font-weight:800; }
        .ctaBig:hover { filter: brightness(1.05); }
        .ctaGhost { all: unset; cursor: pointer; padding: 14px 20px; border-radius:14px; background:#fff; color:#000; font-weight:800; }
        .ctaGhost:hover { filter: brightness(.95); }
        .card { padding:24px; border-radius:16px; background: rgba(17,24,39,0.8); border:1px solid rgba(255,255,255,0.1); }
        .link { all: unset; cursor: pointer; color:#ec4899; font-weight:700; display:block; margin-top:10px; }
        .link:hover { color:#f472b6; }
        .input { padding: 12px 14px; border-radius:12px; background: rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); color:#fff; }
        .close { all: unset; cursor: pointer; position:absolute; top:10px; right:12px; color:#9ca3af; }
        .close:hover { color:#fff; }
        @media (max-width: 480px) {
          h1 { font-size: 40px !important; }
        }
      `}</style>
    </div>
  );
}

