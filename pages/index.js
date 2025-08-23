import { useEffect, useRef, useState } from "react";

export default function Home() {
  const homeRef = useRef(null);
  const posterRef = useRef(null);
  const baddiesRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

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
    // For now we open mail — swap to Formspree/Apps Script easily.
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
            <img src="/xo-logo.png" alt="XO Growth" className="brand-logo" onError={(e) => (e.currentTarget.style.display = "none")} />
            <span className="brand-text"><span className="rg">XO</span> GROWTH</span>
          </button>
          <nav className="links">
            <button className="linkbtn" onClick={() => scrollTo(posterRef)}>About</button>
            <button className="linkbtn" onClick={() => scrollTo(baddiesRef)}>Our Baddies</button>
            <button className="linkbtn" onClick={() => scrollTo(servicesRef)}>Services</button>
            <button className="cta s" onClick={() => setShowApply(true)}>Apply</button>
          </nav>
        </div>
      </header>

      {/* HERO — EXACT look from your first image */}
      <section ref={homeRef} id="home" className="hero">
        <img className="hero-bg" src="/hero-baddies.jpg" alt="XO Growth — The Baddie Agency" />
        <div className="hero-grad" />
        <div className="hero-inner">
          <img src="/xo-logo.png" alt="XO Growth" className="hero-logo" onError={(e) => (e.currentTarget.style.display = "none")} />
          <h1 className="hero-title">
            <span className="rg">The Baddie Agency</span>, Built by Women.<br />
            Scaled by <span className="rg">AI</span>.
          </h1>
          <div className="hero-ctas">
            <button className="cta l" onClick={() => setShowApply(true)}>Apply Now</button>
            <button className="cta ghost" onClick={() => scrollTo(servicesRef)}>Our Services</button>
          </div>
        </div>
      </section>

      {/* POSTER 2 — “BECOME A BADDIE. GET GROWTH” */}
      <section ref={posterRef} id="poster" className="poster-sec">
        <div className="wrap center">
          <img src="/poster-baddies-1.jpg" alt="XO Growth Poster" className="poster-bg" />
          <div className="poster-overlay" />
          <div className="poster-content">
            <img src="/xo-logo.png" alt="XO Growth" className="poster-logo" onError={(e) => (e.currentTarget.style.display = "none")} />
            <h2 className="poster-title">BECOME A BADDIE.<br />GET GROWTH.</h2>
            <div className="poster-ctas">
              <button className="cta l" onClick={() => setShowApply(true)}>APPLY NOW</button>
              <button className="cta outline" onClick={() => scrollTo(servicesRef)}>LEARN MORE</button>
            </div>
            <div className="poster-divider">
              <span>ACCOUNT MANAGEMENT</span>
              <span className="dot" />
              <span>MARKETING &amp; PROMOTION</span>
            </div>
          </div>
        </div>
      </section>

      {/* POSTER 3 — OUR BADDIES strip + labels */}
      <section ref={baddiesRef} id="baddies" className="baddies-sec">
        <div className="wrap">
          <h3 className="label">OUR BADDIES</h3>
          <div className="baddies-card">
            <img src="/poster-baddies-2.jpg" alt="Our Baddies" />
          </div>
          <div className="baddie-tags">
            <span>BOSS BADDIE</span>
            <span>LUXURY BLONDE</span>
            <span>EXOTIC BRUNETTE</span>
            <span>CLASSY GLAM</span>
          </div>
        </div>
      </section>

      {/* SERVICES — simple cards, matches style of third poster */}
      <section ref={servicesRef} id="services" className="section darkgrad">
        <div className="wrap">
          <h2 className="h2 rg">Our Services</h2>
          <div className="cards">
            {[
              { t: "Account Management", d: "24/7 account ops, messaging cadence, retention & upsells." },
              { t: "Strategy & Branding", d: "Luxury visual identity, offer stack, funnel & bio optimization." },
              { t: "AI‑Based Marketing", d: "Automated outreach, CRM sync, paid UGC amplification." },
              { t: "Revenue Ops", d: "Pricing tests, bundles, churn recovery, KPI‑driven growth." },
            ].map((c) => (
              <div key={c.t} className="card">
                <div className="card-title">{c.t}</div>
                <div className="card-desc">{c.d}</div>
                <button className="link" onClick={() => setShowApply(true)}>Get Proposal →</button>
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
            <button className="cta l" onClick={() => setShowApply(true)}>Open Application</button>
            <a className="cta ghost" href="mailto:info@XOGrowth.com">Email Us</a>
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
            <button className="close" onClick={() => setShowApply(false)}>✕</button>
            <h3 className="h3">Apply to XO Growth</h3>
            {!submitted ? (
              <form className="form" onSubmit={handleApplySubmit}>
                <input className="input" name="name" placeholder="Your name" required />
                <input className="input" name="handle" placeholder="Instagram or OnlyFans handle" required />
                <input className="input" type="email" name="email" placeholder="Email" required />
                <select className="input" name="tier">
                  <option>Starter</option>
                  <option>Growth</option>
                  <option>Elite</option>
                </select>
                <textarea className="input" rows={4} name="goals" placeholder="Biggest growth goal in 30 days"></textarea>
                <button className="cta s" type="submit">Submit</button>
                <p className="tiny">Demo uses email compose. I can wire Formspree/Apps Script next.</p>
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

      {/* STYLES */}
      <style jsx>{`
        .site { background:#000; color:#fff; font-family: ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Helvetica Neue,Noto Sans,Arial; }
        .rg { background: linear-gradient(135deg,#ffd1c4,#f3a7a0,#f2a5b4); -webkit-background-clip: text; background-clip: text; color: transparent; }

        .nav { position:sticky; top:0; z-index:10; backdrop-filter: blur(10px); background: rgba(0,0,0,.6); border-bottom:1px solid rgba(255,255,255,.1); }
        .nav-inner { max-width:1120px; margin:0 auto; padding:12px 16px; display:flex; justify-content:space-between; align-items:center; }
        .brand { all:unset; cursor:pointer; display:flex; align-items:center; gap:10px; }
        .brand-logo { height:32px; width:auto; display:block; }
        .brand-text { font-weight:800; letter-spacing:3px; }
        .links { display:flex; gap:16px; color:#d1d5db; font-size:14px; }
        .linkbtn { all:unset; cursor:pointer; }
        .linkbtn:hover { color:#fff; }

        .hero { position:relative; min-height:92vh; display:grid; place-items:center; overflow:hidden; }
        .hero-bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .hero-grad { position:absolute; inset:0; background: radial-gradient(60% 60% at 50% 25%, rgba(0,0,0,.25), rgba(0,0,0,.9)); }
        .hero-inner { position:relative; z-index:1; max-width:980px; margin:0 auto; padding:0 24px; text-align:center; }
        .hero-logo { height:68px; margin:0 auto 12px; display:block; }
        .hero-title { font-size: clamp(34px,5vw,56px); font-weight:800; line-height:1.08; margin:0; }
        .hero-ctas { margin-top:22px; display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }

        .poster-sec { position:relative; }
        .wrap { max-width:1120px; margin:0 auto; padding:80px 24px; }
        .center { text-align:center; }
        .poster-bg { width:100%; border-radius:24px; display:block; }
        .poster-overlay { display:none; } /* image already contains styling */
        .poster-content { margin-top:28px; }
        .poster-logo { height:54px; margin:0 auto 8px; display:block; }
        .poster-title { font-size: clamp(28px,4.8vw,48px); font-weight:800; letter-spacing:1px; }
        .poster-ctas { margin-top:18px; display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
        .poster-divider { margin-top:18px; display:flex; gap:14px; justify-content:center; align-items:center; color:#d1d5db; font-weight:700; letter-spacing:.5px; }
        .dot { width:6px; height:6px; border-radius:50%; background:#f2a5b4; display:inline-block; }

        .baddies-sec { background:#0b0b0b; }
        .label { text-align:center; color:#f2a5b4; font-weight:800; letter-spacing:1px; margin:0 0 16px; font-size:18px; }
        .baddies-card img { width:100%; border-radius:24px; border:1px solid rgba(255,255,255,.1); display:block; }
        .baddie-tags { margin-top:16px; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; text-align:center; color:#d1d5db; font-weight:700; }
        @media (min-width: 720px) { .baddie-tags { grid-template-columns:repeat(4,minmax(0,1fr)); } }

        .section { padding:80px 24px; }
        .darkgrad { background: linear-gradient(to bottom,#000,#0a0a0a,#000); }
        .h2 { font-size: clamp(28px,4.2vw,40px); font-weight:800; margin:0 0 12px; }
        .h3 { font-size:24px; font-weight:800; margin:0; }
        .muted { color:#d1d5db; }
        .tiny { font-size:12px; color:#9ca3af; }

        .cards { display:grid; gap:24px; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); }
        .card { padding:24px; border-radius:16px; background: rgba(17,24,39,.82); border:1px solid rgba(255,255,255,.1); }
        .card-title { font-size:20px; font-weight:800; margin-bottom:8px; }
        .card-desc { color:#d1d5db; }
        .link { all:unset; cursor:pointer; color:#f2a5b4; font-weight:700; margin-top:10px; display:inline-block; }
        .link:hover { filter:brightness(1.1); }

        .cta { all:unset; cursor:pointer; padding:10px 16px; border-radius:14px; font-weight:800; }
        .cta.l { padding:14px 20px; background:#f2a5b4; color:#160f11; }
        .cta.s { background:#f2a5b4; color:#160f11; }
        .cta.ghost { background:#fff; color:#000; }
        .cta.outline { border:1px solid #f2a5b4; color:#f2a5b4; }
        .cta:hover { filter:brightness(1.04); }

        .footer { padding:24px; text-align:center; color:#9ca3af; border-top:1px solid rgba(255,255,255,.1); }

        .modal { position:fixed; inset:0; z-index:50; display:grid; place-items:center; background:rgba(0,0,0,.7); padding:16px; }
        .modal-card { position:relative; width:100%; max-width:560px; background:#000; border:1px solid rgba(255,255,255,.1); border-radius:16px; padding:20px; }
        .close { all:unset; cursor:pointer; position:absolute; top:10px; right:12px; color:#9ca3af; }
        .close:hover { color:#fff; }
        .form { margin-top:16px; display:grid; gap:12px; text-align:left; }
        .input { padding:12px 14px; border-radius:12px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); color:#fff; }
        img { display:block; }
      `}</style>
    </div>
  );
}

