// pages/index.js
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const baddiesRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => (document.documentElement.style.scrollBehavior = "auto");
  }, []);
  const go = (r) => r?.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const submit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target).entries());
    const subject = encodeURIComponent("XO Growth — New Application");
    const body = encodeURIComponent(
      `Name: ${d.name}\nHandle: ${d.handle}\nEmail: ${d.email}\nTier: ${d.tier}\nGoals: ${d.goals||""}`
    );
    window.location.href = `mailto:info@XOGrowth.com?subject=${subject}&body=${body}`;
    setOpen(false);
  };

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="inner container">
          <button className="brand" onClick={() => go(heroRef)}>
            <img src="/xo-logo.png" alt="XO Growth" onError={(e)=>e.currentTarget.style.display="none"} />
            <span className="brand-text"><span className="rg">XO</span> GROWTH</span>
          </button>
          <div>
            <button className="btn btn-rose" onClick={()=>setOpen(true)}>Apply</button>
          </div>
        </div>
      </nav>

      {/* POSTER 1 — HERO */}
      <header ref={heroRef} className="hero">
        {/* If you want the exact 4‑women shot as a background, place it in /public/hero-baddies.jpg */}
        <img className="bg" src="/hero-baddies.jpg" alt="" />
        <div className="content">
          <img className="logo" src="/xo-logo.png" alt="" onError={(e)=>e.currentTarget.style.display="none"} />
          <h1>
            <span className="rg" style={{fontFamily:"Cinzel,serif"}}>The Baddie Agency</span>, Built by Women.<br/>
            Scaled by <span className="rg" style={{fontFamily:"Cinzel,serif"}}>AI</span>.
          </h1>
          <div className="cta-row">
            <button className="btn btn-lg btn-rose" onClick={()=>setOpen(true)}>Apply Now</button>
            <button className="btn btn-lg btn-ghost" onClick={()=>go(servicesRef)}>Our Services</button>
          </div>
        </div>
      </header>

      {/* POSTER 2 — BECOME A BADDIE / GET GROWTH */}
      <section ref={aboutRef} className="poster">
        <div className="container">
          <img src="/xo-logo.png" alt="" style={{height:54,margin:"0 auto 10px",display:"block"}} onError={(e)=>e.currentTarget.style.display="none"} />
          <h2 className="rg">BECOME A BADDIE.<br/>GET GROWTH.</h2>
          <div className="cta-row" style={{textAlign:"center"}}>
            <button className="btn btn-lg btn-rose" onClick={()=>setOpen(true)}>APPLY NOW</button>
            <button className="btn btn-lg btn-outline" onClick={()=>go(servicesRef)}>LEARN MORE</button>
          </div>

          <div className="divider">
            <div className="labels">
              <span>ACCOUNT MANAGEMENT</span>
              <span className="dot"></span>
              <span>MARKETING &amp; PROMOTION</span>
            </div>
          </div>
        </div>
      </section>

      {/* OUR BADDIES STRIP */}
      <section ref={baddiesRef} className="baddies">
        <div className="container">
          <h3>OUR BADDIES</h3>
          <div className="panel">
            {/* If you want silhouettes exactly like your poster #2, keep a flattened image at /public/poster-baddies-2.jpg.
                Or swap to your real model shots later. */}
            <img src="/poster-baddies-2.jpg" alt="Our Baddies Presentation"/>
          </div>
          <div className="tags">
            <span>BOSS BADDIE</span>
            <span>LUXURY BLONDE</span>
            <span>EXOTIC BRUNETTE</span>
            <span>CLASSY GLAM</span>
          </div>
        </div>
      </section>

      {/* SERVICES — matches poster #3 vibe */}
      <section ref={servicesRef} className="section" style={{background:"linear-gradient(180deg,#0d0b0c,#0f0c0d,#0d0b0c)"}}>
        <div className="container">
          <h2 className="rg" style={{fontFamily:"Cinzel,serif"}}>MAXIMIZE YOUR EARNINGS ON ONLYFANS</h2>
          <div className="cta-row" style={{marginBottom:28}}>
            <button className="btn btn-lg btn-rose" onClick={()=>setOpen(true)}>APPLY NOW</button>
            <button className="btn btn-lg btn-outline" onClick={()=>go(servicesRef)}>OUR SERVICES</button>
          </div>

          <div className="cards">
            {[
              {t:"Account Management",d:"24/7 account ops, messaging cadence, retention & upsells."},
              {t:"Strategy & Branding",d:"Luxury visual identity, offer stack, funnel & bio optimization."},
              {t:"AI‑Based Marketing",d:"Automated outreach, CRM sync, paid UGC amplification."},
              {t:"Revenue Ops",d:"Pricing tests, bundles, churn recovery, KPI‑driven growth."},
            ].map(x=>(
              <div className="card" key={x.t}>
                <div className="t">{x.t}</div>
                <div className="d">{x.d}</div>
                <a className="link" onClick={()=>setOpen(true)}>Get Proposal →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section ref={contactRef} className="section">
        <div className="container" style={{textAlign:"center"}}>
          <h2 style={{fontFamily:"Cinzel,serif"}}>Ready to Scale?</h2>
          <p style={{color:"var(--muted)"}}>Tap below and tell us about your brand. We’ll reply with a tailored plan.</p>
          <div className="cta-row">
            <button className="btn btn-lg btn-rose" onClick={()=>setOpen(true)}>Open Application</button>
            <a className="btn btn-lg btn-ghost" href="mailto:info@XOGrowth.com">Email Us</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} XO Growth — info@XOGrowth.com — @XOGrowthAgency
      </footer>

      {/* APPLY MODAL */}
      {open && (
        <div className="modal" onClick={(e)=> e.target===e.currentTarget && setOpen(false)}>
          <div className="box">
            <button className="close" onClick={()=>setOpen(false)}>✕</button>
            <h3 style={{margin:0,fontFamily:"Cinzel,serif"}}>Apply to XO Growth</h3>
            <form className="form" onSubmit={submit}>
              <input className="input" name="name" placeholder="Your name" required/>
              <input className="input" name="handle" placeholder="Instagram or OnlyFans handle" required/>
              <input className="input" type="email" name="email" placeholder="Email" required/>
              <select className="input" name="tier">
                <option>Starter</option>
                <option>Growth</option>
                <option>Elite</option>
              </select>
              <textarea className="input" rows={4} name="goals" placeholder="Biggest growth goal in 30 days"/>
              <button className="btn btn-rose" type="submit">Submit</button>
              <div className="tiny">Demo submits via email compose. I can wire Formspree/Apps Script next.</div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

