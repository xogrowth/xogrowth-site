export default function Home() {
  return (
    <div style={{minHeight:'100vh',backgroundColor:'#000',color:'#fff',fontFamily:'ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Helvetica Neue,Noto Sans,Arial'}}>
      <header style={{position:'sticky',top:0,backdropFilter:'blur(6px)',borderBottom:'1px solid rgba(255,255,255,0.1)',background:'rgba(0,0,0,0.6)',zIndex:10}}>
        <div style={{maxWidth:1120,margin:'0 auto',padding:'12px 16px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div><span style={{color:'#ec4899',fontWeight:800,letterSpacing:3}}>XO</span><span style={{fontWeight:800,letterSpacing:3}}> GROWTH</span></div>
          <nav style={{display:'flex',gap:16,color:'#d1d5db',fontSize:14}}>
            <a href="#about" style={{textDecoration:'none',color:'inherit'}}>About</a>
            <a href="#services" style={{textDecoration:'none',color:'inherit'}}>Services</a>
            <a href="#contact" style={{textDecoration:'none',color:'inherit'}}>Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" style={{position:'relative',minHeight:'88vh',display:'grid',placeItems:'center',overflow:'hidden'}}>
        <img src="/mockup1.jpg" alt="XO Growth Mockup Woman Hero" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:0.7}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.88))'}}/>
        <div style={{position:'relative',zIndex:1,maxWidth:900,margin:'0 auto',padding:'0 24px',textAlign:'center'}}>
          <h1 style={{fontSize:64,fontWeight:800,lineHeight:1.05}}>Luxury, AI, <span style={{color:'#ec4899'}}>Growth.</span></h1>
          <p style={{marginTop:16,fontSize:20,color:'#e5e7eb'}}>AI-driven OnlyFans agency for premium creators. We automate outreach, optimize conversions, and scale revenue while keeping your brand luxury.</p>
        </div>
      </section>

      <section id="about" style={{padding:'80px 24px'}}>
        <div style={{maxWidth:1120,margin:'0 auto',display:'grid',gap:32,gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',alignItems:'center'}}>
          <div style={{borderRadius:24,overflow:'hidden',border:'1px solid rgba(255,255,255,0.1)'}}>
            <img src="/mockup2.jpg" alt="XO Growth Mockup Woman About" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
          </div>
          <div>
            <h2 style={{fontSize:40,fontWeight:800,marginBottom:16}}>Why XO Growth</h2>
            <p style={{color:'#d1d5db',fontSize:18,lineHeight:1.6}}>We merge concierge branding with automation. Our system pairs ManyChat/DM flows, Buffer scheduling, and data-backed offer stacks with a human closer at the right time.</p>
          </div>
        </div>
      </section>

      <section id="services" style={{padding:'80px 24px',background:'linear-gradient(to bottom, #000, #0a0a0a, #000)'}}>
        <div style={{maxWidth:1120,margin:'0 auto'}}>
          <h2 style={{fontSize:40,fontWeight:800,marginBottom:24,color:'#ec4899'}}>Services</h2>
          <div style={{display:'grid',gap:24,gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))'}}>
            {[
              {title:'AI Outreach', desc:'Automated IG/TT DMs, lead capture, CRM sync, and handoff to closer.'},
              {title:'Luxury Branding', desc:'Visual identity, bio/landing pages, offer stack and upsell flows.'},
              {title:'Revenue Ops', desc:'Pricing tests, bundles, churn recovery, and KPI-driven experiments.'},
            ].map(card => (
              <div key={card.title} style={{padding:24,borderRadius:16,background:'rgba(17,24,39,0.8)',border:'1px solid rgba(255,255,255,0.1)'}}>
                <div style={{fontSize:22,fontWeight:800,marginBottom:8}}>{card.title}</div>
                <div style={{color:'#d1d5db'}}>{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" style={{padding:'80px 24px'}}>
        <div style={{maxWidth:800,margin:'0 auto',textAlign:'center'}}>
          <h2 style={{fontSize:40,fontWeight:800,marginBottom:16}}>Ready to Scale?</h2>
          <p style={{color:'#d1d5db'}}>Tap below and tell us about your brand. We will reply with a tailored growth plan.</p>
          <a href="mailto:info@XOGrowth.com" style={{display:'inline-block',marginTop:24,padding:'12px 20px',borderRadius:12,background:'#ec4899',color:'#fff',textDecoration:'none',fontWeight:700}}>Email Us</a>
        </div>
      </section>

      <footer style={{padding:'24px',textAlign:'center',color:'#9ca3af',borderTop:'1px solid rgba(255,255,255,0.1)'}}>
        © {new Date().getFullYear()} XO Growth — info@XOGrowth.com — @XOGrowthAgency
      </footer>
    </div>
  );
}
