import { useEffect, useRef, useState } from "react";

export default function Home() {
  // Refs for smooth scroll
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const baddiesRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

  // UI state
  const [showApply, setShowApply] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => (document.documentElement.style.scrollBehavior = "auto");
  }, []);

  const scrollTo = (ref) => ref?.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  function handleApplySubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const subject = encodeURIComponent("XO Growth — New Application");
    const body = encodeURIComponent(
      `Name: ${data.name}\nHandle: ${data.handle}\nEmail: ${data.email}\nTier: ${data.tier}\nGoals: ${data.goals || ""}`
    );
    window.location.href = `mailto:info@XOGrowth.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setShowApply(false), 900);
  }

  return (
    <div className="site">
      {/* NAV */}
      <header className="nav">
        <div className="nav-inner">
          <button onClick={() => scrollTo(homeRef)} className="brand">
            {/* show logo if present, else text */}
            <img src="/xo-logo.png" alt="XO Growth" className="brand-logo" onError={(e) => (e.currentTarget.style.display = "none")} />
            <span className="brand-text"><span className="rg">XO</span> GROWTH</span>
          </button>
          <nav className="links">
            <button onClick={() => scrollTo(aboutRef)} className="linkbtn">About</button>
            <button onClick={() => scrollTo(baddiesRef)} className="linkbtn">Our Baddies</button>
            <button onClick={() => scrollTo(servicesRef)} className="linkbtn">Services</button>
            <button onClick={() => scrollTo(contactRef)} className="linkbtn">Contact</button>
            <button onClick={() => setShowApply(true)} className="cta s">Apply</button>
          </nav>
        </div>
      </header>

      {/* HERO — uses your 4‑women shot, rose‑gold headline, CTAs */}
      <section ref={homeRef} id="home" className="hero">
        <img src="/hero-baddies.jpg" alt="XO Growth — The Baddie Agency" className="hero-bg" />
        <div className="hero-grad" />
        <div className="hero-inner">
          <img src="/xo-logo.png" alt="XO Growth Logo" className="hero-logo" onError={(e) => (e.currentTarget.style.display = "none")} />
          <h1 className="hero-title">
            <span className="rg">The Baddie Agency</span>, Built by Women.<br />
            Scaled by <span className="rg">AI</span>.
          </h1>
          <div className="hero-ctas">
            <button onClick={() => setShowApply(true)} className="cta l">Apply Now</button>
            <button onClick={() => scrollTo(servicesRef)} className="cta ghost">Our Services</button>
          </div>
          <div className="hero-pills">
            <span className="pill">Luxury Branding</span>
            <span className="pill">AI Outreach</span>
            <span className="pill">Human Closer</span>
            <span className="pill">Revenue Ops</span>
          </div>
        </div>
      </section>

      {/* ABOUT — short, confident */}
      <section ref={aboutRef} id="about" className="section">
        <div className="wrap grid2">
          <div className="card-img">
            <img src="/poster-baddies-1.jpg" alt="XO Growth Poster" />
          </div>
          <div>
            <h2 className="h2">Why XO Growth</h2>
            <p className="muted">
              We merge concierge branding with automation. ManyChat DM flows, Buffer scheduling, data‑backed offer stacks —
              with a human closer stepping in only when it drives conversion. You get speed, polish, and results.
            </p>
            <ul className="bullets">
              <li>✨ AI lead‑gen + objection filtering</li>
              <li>✨ Luxury brand polish that converts</li>
              <li>✨ Weekly growth sprints + transparent reporting</li>
            </ul>
            <button onClick={() => setShowApply(true)} className="cta s" style={{ marginTop: 12 }}>Apply in 60s</button>
          </div>
        </div>
      </section>

      {/* OUR BADDIES — visual section styled like your posters */}
      <section ref={baddiesRef} id="baddies" className="section alt">
        <div className="wrap">
          <h2 className="h2 rg">Our Baddies</h2>
          <p className="muted center">Boss Baddie · Luxury Blonde · Exotic Brunette · Classy Glam</p>
          <div className="poster">
            <img src="/poster-baddies-2.jpg" alt="Our Baddies" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section ref={servicesRef} id="services" className="section darkgrad">
        <div className="wrap">
          <h2 className="h2 rg">Services</h2>
          <div className="cards">
            {[
              { title: "AI Outreach", desc: "Automated IG/TT DMs, lead capture, CRM sync, handoff to closer." },
              { title: "Luxury Branding", desc: "Visual identity, bios/landing pages, offer stack + upsell flows." },
              { title: "Revenue Ops", desc: "Pricing tests, bundles, churn recovery, KPI‑driven experiments." },
            ].map((c) => (
              <div key={c.title} className="card">
                <div className="card-title">{c.title}</div>
                <div className="card-desc">{c.desc}</div>
                <button onClick={() => setShowApply(true)} className="link">Get Proposal →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactRef} id="contact" className="section">
        <div className="wrap center">
          <h2 className="h2">Ready to Scale?</h2>
          <p className="muted">Tap below and tell us about your brand. We’ll reply with a tailored plan.</p>
          <div className="hero-ctas">
            <button onClick={() => setShowApply(true)} className="cta l">Open Application</button>
            <a href="mailto:info@XOGrowth.com" className="cta ghost">Email Us</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © {new Date().getFullYear()} XO Growth — info@XOGrowth.com — @XOGrowthAgency
      </footer>

      {/* APPLY MODAL */}
      {showApply && (
        <div className="modal">
          <div className="modal-card">
            <button onClick={() => setShowApply(false)} className="close">✕</button>
            <h3 className="h3">Apply to XO Growth</h3>
            {!submitted ? (
              <form onSubmit={handleApplySubmit} className="form">
                <input name="name" placeholder="Your name" className="input" required />
                <input name="handle" placeholder="Instagram or OnlyFans handle" className="input" required />
                <input type="email" name="email" placeholder="Email" className="input" required />
                <select name="tier" className="input">
                  <option>Starter</option>
                  <option>Growth</option>
                  <option>Elite</option>
                </select>
                <textarea name="goals" rows={4} placeholder="Biggest growth goal in 30 days" className="input" />
                <button className="cta s" type="submit">Submit</button>
                <p className="tiny">Demo submits via mailto for now — I can wire Formspree/Apps Script next.</p>
              </form>
            ) : (
              <div className="center" style={{ marginTop: 12 }}>
                <div className="h3 rg">Submitted ✔</div>
                <p className="muted">Thanks! We’ll reach out from <b>info@XOGrowth.com</b>.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Inline styles */}
      <style jsx>{`
        .site { min-height: 100vh; background:#000; color:#fff; font-family: ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Helvetica Neue,Noto Sans,Arial; }
        .nav { position: sticky; top:0; z-index:10; backdrop-filter: blur(8px); border-bottom:1px solid rgba(255,255,255,.1); background: rgba(0,0,0,.6); }
        .nav-inner { max-width:1120px; margin:0 auto; padding:12px 16px; display:flex; justify-content:space-between; align-items:center; }
        .brand { all:unset; cursor:pointer; display:flex; align-items:center; gap:10px; }
        .brand-logo { height:32px; width:auto; display:block; }
        .brand-text { letter-spacing:3px; font-weight:800; display:inline-block; }
        .rg { background: linear-gradient(135deg,#ffd1c4,#f3a7a0,#f2a5b4); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .links { display:flex; gap:16px; color:#d1d5db; font-size:14px; }
        .linkbtn { all:unset; cursor:pointer; }
        .linkbtn:hover { color:#fff; }

        .hero { position:relative; min-height:92vh; display:grid; place-items:center; overflow:hidden; }
        .hero-bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .hero-grad { position:absolute; inset:0; background: radial-gradient(60% 60% at 50% 30%, rgba(0,0,0,.25), rgba(0,0,0,.85)); }
        .hero-inner { position:relative; z-index:1; max-width:980px; margin:0 auto; padding:0 24px; text-align:center; }
        .hero-logo { height:60px; margin:0 auto 12px; display:block; }
        .hero-title { font-size: clamp(32px, 5.4vw, 56px); line-height:1.08; font-weight:800; margin:0; }
        .hero-ctas { margin-top:20px; display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
        .pill { padding:8px 12px; border-radius:999px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); color:#e5e7eb; font-size:12px; }
        .hero-pills { margin-top:16px; display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }

        .section { padding:80px 24px; }
        .alt { background:#0b0b0b; }
        .darkgrad { background: linear-gradient(to bottom,#000,#0a0a0a,#000); }
        .wrap { max-width:1120px; margin:0 auto; }
        .grid2 { display:grid; gap:32px; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); align-items:center; }
        .card-img { border-radius:24px; overflow:hidden; border:1px solid rgba(255,255,255,.1); }
        .poster img { width:100%; height:auto; border-radius:24px; border:1px solid rgba(255,255,255,.1); }

        .h2 { font-size: clamp(28px, 4.2vw, 40px); font-weight:800; margin:0 0 12px; }
        .h3 { font-size:24px; font-weight:800; margin:0; }
        .muted { color:#d1d5db; }
        .tiny { font-size:12px; color:#9ca3af; }
        .center { text-align:center; }
        .bullets { margin:12px 0 0; padding-left:18px; line-height:1.8; }

        .cards { display:grid; gap:24px; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); }
        .card { padding:24px; border-radius:16px; background: rgba(17,24,39,.82); border:1px solid rgba(255,255,255,.1); }
        .card-title { font-size:22px; font-weight:800; margin-bottom:8px; }
        .card-desc { color:#d1d5db; }
        .link { all:unset; cursor:pointer; margin-top:10px; font-weight:700; color:#f2a5b4; }
        .link:hover { filter: brightness(1.1); }

        .cta { all:unset; cursor:pointer; padding:10px 16px; border-radius:14px; font-weight:800; }
        .cta.l { padding:14px 20px; background:#f2a5b4; color:#160f11; }
        .cta.s { background:#f2a5b4; color:#160f11; }
        .cta.ghost { background:#fff; color:#000; }
        .cta:hover { filter: brightness(1.04); }

        .footer { padding:24px; text-align:center; color:#9ca3af; border-top:1px solid rgba(255,255,255,.1); }

        .modal { position:fixed; inset:0; z-index:50; display:grid; place-items:center; background:rgba(0,0,0,.7); padding:16px; }
        .modal-card { position:relative; width:100%; max-width:560px; background:#000; border:1px solid rgba(255,255,255,.1); border-radius:16px; padding:20px; }
        .close { all:unset; cursor:pointer; position:absolute; top:10px; right:12px; color:#9ca3af; }
        .close:hover { color:#fff; }
        .form { margin-top:16px; display:grid; gap:12px; text-align:left; }
        .input { padding:12px 14px; border-radius:12px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); color:#fff; }
        img { display:block; }
        @media (max-width: 480px) { .hero-title { font-size: 34px; } }
      `}</style>
    </div>
  );
}
button { cursor: pointer; }
img { display: block; }
