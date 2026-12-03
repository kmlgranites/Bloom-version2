// Backdoor V1 · Post-onboarding paywall: Matches ready → Choose plan → Dodo checkout → Dashboard
const { T:pT, FD:pFD, FB:pFB } = window;
const P_BG = "linear-gradient(180deg,#EAF7F7 0%,#F5FAFA 45%,#FAFBFB 100%)";
const P_CARD = { background:"#fff", borderRadius:28, boxShadow:"0 53px 32px #00000005, 0 6px 13px #0000000a, 0 1px 3px #8f8f8f33, 0 0 0 1px #eaeaea" };
const P_JOBS = [
  { role:"Backend Engineer", co:"Stripe", loc:"Remote, US", m:92 },
  { role:"Software Engineer, Payments", co:"Ramp", loc:"New York, NY", m:89 },
  { role:"Frontend Engineer", co:"Linear", loc:"Remote, US", m:86 },
  { role:"Full Stack Engineer", co:"Notion", loc:"New York, NY", m:81 },
  { role:"Platform Engineer", co:"Vercel", loc:"Remote, US", m:79 },
  { role:"Software Engineer II", co:"Figma", loc:"San Francisco, CA", m:77 },
];
const P_PLANS = {
  quarterly:{ name:"Accelerator", tag:"BEST VALUE · SAVE 14%", desc:<React.Fragment>Up to <b>900</b> applications every 3 months</React.Fragment>,
    then:"then $16.33/mo, billed $49 every 3 months", price:"$49", per:"3 months", note:"$49 every 3 months ($16.33/month)", agree:"$49 when my 5th free application is submitted, then every quarter" },
  monthly:{ name:"Starter", desc:<React.Fragment>Up to <b>300</b> applications a month</React.Fragment>,
    then:"then $19/month", price:"$19", per:"month", note:"$19 a month", agree:"$19 when my 5th free application is submitted, then every month" },
};

function PLogoBar({ onBack }) {
  return (
    <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:22, width:"100%"}}>
      <img src="assets/bloom-logo.svg" alt="bloom" style={{height:30, width:"auto"}}/>
      {onBack && <button onClick={onBack} className="bd-textlink" style={{alignSelf:"flex-start", display:"flex", alignItems:"center", gap:8, border:"none", background:"none",
        padding:0, cursor:"pointer", fontFamily:pFB, fontSize:15, fontWeight:700, color:pT.ink}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back</button>}
    </div>
  );
}

function PConfetti() {
  const bits = React.useMemo(()=>Array.from({length:42}, (_,i)=>({
    l: Math.random()*100, d: 3.2 + Math.random()*2.6, dl: Math.random()*1.6, r: Math.random()*360,
    c: ["#0BB3B3","#5AEBEB","#F7C948","#F2623A","#1F8A5B","#022F36","#BDEBF2"][i%7], w: 5 + Math.random()*6, h: i%3 ? 4 + Math.random()*4 : 10,
  })), []);
  return (
    <div aria-hidden="true" style={{position:"fixed", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:1}}>
      {bits.map((b,i)=><span key={i} className="pw-bit" style={{left:`${b.l}%`, width:b.w, height:b.h, background:b.c, borderRadius: i%4===0 ? "50%" : 2,
        animationDuration:`${b.d}s`, animationDelay:`${b.dl}s`, transform:`rotate(${b.r}deg)`}}/>)}
    </div>
  );
}

function PMatches({ st, onNext }) {
  const TOTAL = 1248;
  const [n, setN] = React.useState(0);
  const [shown, setShown] = React.useState(0);
  React.useEffect(()=>{
    const t0 = Date.now();
    const cnt = setInterval(()=>{ const p = Math.min(1, (Date.now()-t0)/1400); setN(Math.round(TOTAL*(1-Math.pow(1-p,3)))); if(p>=1) clearInterval(cnt); }, 30);
    const iv = setInterval(()=>setShown(s=>s<P_JOBS.length ? s+1 : s), 420);
    return ()=>{ clearInterval(cnt); clearInterval(iv); };
  }, []);
  const prefs = [
    ["M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", (st.cities && st.cities[0]) || "Austin, TX + 2"],
    ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18", (st.setting && st.setting[0]) || "Remote"],
    ["M4 8h16v12H4z M9 8V5h6v3", (st.engKinds && st.engKinds[0]) || "Backend Engineer"],
    ["M3 17l6-6 4 4 8-8 M15 7h6v6", (st.level && st.level[0] ? st.level[0] + " level" : "Mid level")],
  ];
  const list = P_JOBS.slice(0, shown).slice(-3);
  return (
    <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:28, width:"min(820px, 100%)"}}>
      <PLogoBar/>
      <div style={{display:"flex", alignItems:"center", gap:18}}>
        <svg aria-hidden="true" className="m-hide" width="54" height="78" viewBox="0 0 54 78" fill="none" style={{flexShrink:0}}>
          <path d="M46 74C24 66 12 46 14 6" stroke="#B7BC8F" strokeWidth="2.4" strokeLinecap="round"/>
          {[[14,10,-30],[12,22,-20],[13,34,-10],[17,46,0],[23,57,12],[31,66,26]].map(([x,y,r],i)=>(
            <React.Fragment key={i}>
              <ellipse cx={x-5} cy={y} rx="6" ry="2.8" transform={`rotate(${r-40} ${x-5} ${y})`} fill="#C7CB9F"/>
              <ellipse cx={x+5} cy={y+2} rx="6" ry="2.8" transform={`rotate(${r+40} ${x+5} ${y+2})`} fill="#B7BC8F"/>
            </React.Fragment>
          ))}
        </svg>
        <h1 style={{fontFamily:pFD, fontWeight:700, fontSize:"clamp(30px,4.6vw,46px)", lineHeight:1.12, letterSpacing:"-0.025em", textAlign:"center", margin:0, color:pT.ink, textWrap:"balance"}}>
          Congratulations, your job matches are ready!</h1>
        <svg aria-hidden="true" className="m-hide" width="54" height="78" viewBox="0 0 54 78" fill="none" style={{flexShrink:0, transform:"scaleX(-1)"}}>
          <path d="M46 74C24 66 12 46 14 6" stroke="#B7BC8F" strokeWidth="2.4" strokeLinecap="round"/>
          {[[14,10,-30],[12,22,-20],[13,34,-10],[17,46,0],[23,57,12],[31,66,26]].map(([x,y,r],i)=>(
            <React.Fragment key={i}>
              <ellipse cx={x-5} cy={y} rx="6" ry="2.8" transform={`rotate(${r-40} ${x-5} ${y})`} fill="#C7CB9F"/>
              <ellipse cx={x+5} cy={y+2} rx="6" ry="2.8" transform={`rotate(${r+40} ${x+5} ${y+2})`} fill="#B7BC8F"/>
            </React.Fragment>
          ))}
        </svg>
      </div>
      <div style={{...P_CARD, width:"100%", padding:"22px 22px 8px", boxSizing:"border-box", position:"relative", zIndex:2}}>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14}}>
          <span style={{display:"flex", alignItems:"center", gap:10, fontSize:17, fontWeight:700, color:pT.ink}}>
            <span style={{width:10, height:10, borderRadius:"50%", background:"#0BB3B3"}}/>Your matches</span>
          <span style={{display:"flex", alignItems:"center", gap:6, fontSize:12.5, fontWeight:800, letterSpacing:".08em", color:"#14663F", background:"#DFF6E8", borderRadius:999, padding:"5px 12px"}}>
            <span className="pw-pulse" style={{width:7, height:7, borderRadius:"50%", background:"#22A565"}}/>LIVE</span>
        </div>
        <div style={{background:"#EEFAFB", borderRadius:18, padding:"18px 22px", display:"flex", alignItems:"baseline", gap:14, flexWrap:"wrap"}}>
          <span style={{fontFamily:pFD, fontWeight:700, fontSize:"clamp(40px,6vw,58px)", lineHeight:1, color:pT.ink, fontVariantNumeric:"tabular-nums"}}>{n.toLocaleString("en-US")}</span>
          <span style={{fontSize:16.5, color:pT.ink, fontWeight:500}}>jobs match your <b>résumé and preferences</b></span>
        </div>
        <div style={{display:"flex", flexDirection:"column", gap:10, padding:"12px 0 14px", minHeight:3*84, maskImage:"linear-gradient(180deg,#000 75%,transparent)", WebkitMaskImage:"linear-gradient(180deg,#000 75%,transparent)"}}>
          {list.map(j=>(
            <div key={j.co} className="pw-row" style={{display:"flex", alignItems:"center", gap:14, border:"1px solid #EEF0F2", borderRadius:18, padding:"14px 16px", background:"#FBFCFC"}}>
              <span style={{width:46, height:46, borderRadius:12, border:"1px solid #EEF0F2", background:"#fff", display:"grid", placeItems:"center", flexShrink:0}}>
                {window.CLogo ? <window.CLogo co={j.co} size={32}/> : null}</span>
              <span style={{flex:1, minWidth:0}}>
                <span style={{display:"block", fontSize:16, fontWeight:700, color:pT.ink, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}}>{j.role}</span>
                <span style={{display:"block", fontSize:14, fontWeight:500, color:"#6B7780"}}>{j.co} · {j.loc}</span></span>
              <span style={{fontSize:14, fontWeight:800, color:"#14663F", background:"#E6F6EE", borderRadius:999, padding:"7px 13px", whiteSpace:"nowrap"}}>{j.m}% match</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:12, position:"relative", zIndex:2}}>
        <span style={{fontSize:15, fontWeight:500, color:"#4B5A5E"}}>Based on your preferences</span>
        <div style={{display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center"}}>
          {prefs.map(([p,l])=>(
            <span key={l} style={{display:"inline-flex", alignItems:"center", gap:8, background:"#E3F6F7", borderRadius:999, padding:"8px 14px", fontSize:14.5, fontWeight:600, color:pT.ink}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={p}/></svg>{l}</span>
          ))}
        </div>
        <span style={{display:"flex", alignItems:"center", gap:7, fontSize:14, color:"#4B5A5E", marginTop:4}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
          <span><b style={{color:pT.ink}}>Updated daily.</b> New matches are added every 24 hours.</span></span>
      </div>
      <button autoFocus onClick={onNext} className="bd-cta" style={{position:"relative", zIndex:2, width:"min(520px,100%)", padding:"18px 0", borderRadius:999, border:"none", background:pT.ink,
        color:"#fff", fontFamily:pFB, fontSize:18, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10}}>
        Next <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </div>
  );
}

function PPlanRow({ k, sel, onSel }) {
  const p = P_PLANS[k], on = sel===k;
  return (
    <button onClick={()=>onSel(k)} role="radio" aria-checked={on} style={{width:"100%", textAlign:"left", cursor:"pointer", fontFamily:pFB, display:"flex", alignItems:"center", gap:18,
      padding:"22px 24px", borderRadius:20, border: on ? `2px solid ${pT.ink}` : "1.5px solid #E6E8EC", background: on ? "#EEFAFB" : "#fff", boxSizing:"border-box", flexWrap:"wrap"}}>
      <span style={{width:26, height:26, borderRadius:"50%", flexShrink:0, display:"grid", placeItems:"center", background: on ? pT.ink : "#fff", border: on ? "none" : "2px solid #9AA3AB"}}>
        {on && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>}</span>
      <span style={{flex:"1 1 220px", minWidth:0, display:"flex", flexDirection:"column", gap:7, alignItems:"flex-start"}}>
        <span style={{fontSize:16, fontWeight:800, letterSpacing:".07em", color:"#0B0F14"}}>{p.name.toUpperCase()}</span>
        {p.tag && <span style={{fontSize:11.5, fontWeight:800, letterSpacing:".06em", color:"#fff", background:pT.ink, borderRadius:999, padding:"4px 11px"}}>{p.tag}</span>}
        <span style={{fontSize:15.5, color:"#1F2937", fontWeight:500}}>{p.desc}</span></span>
      <span style={{flex:"0 0 auto", marginLeft:"auto", textAlign:"right"}}>
        <span style={{display:"block"}}><span style={{fontFamily:pFD, fontSize:32, fontWeight:700, color:"#127A4A"}}>$0</span> <span style={{fontSize:15, color:"#4B5A5E"}}>today</span></span>
        <span style={{display:"block", fontSize:13.5, color:"#4B5A5E", fontWeight:500}}>{p.then}</span></span>
    </button>
  );
}

function PPlans({ plan, setPlan, onBack, onNext }) {
  return (
    <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:24, width:"min(760px, 100%)"}}>
      <PLogoBar onBack={onBack}/>
      <div style={{textAlign:"center"}}>
        <h1 style={{fontFamily:pFD, fontWeight:700, fontSize:"clamp(30px,4.6vw,46px)", lineHeight:1.12, letterSpacing:"-0.025em", margin:"0 0 14px", color:pT.ink}}>Your first 5 applications are on us.</h1>
        <p style={{fontSize:17, lineHeight:1.55, color:"#4B5A5E", margin:0, maxWidth:560, textWrap:"pretty"}}>Bloom applies to these jobs for you. You pay nothing until your 5th application is submitted.</p>
      </div>
      <div role="radiogroup" aria-label="Choose a plan" style={{...P_CARD, width:"100%", padding:"28px 26px 24px", boxSizing:"border-box", display:"flex", flexDirection:"column", gap:14}}>
        <PPlanRow k="quarterly" sel={plan} onSel={setPlan}/>
        <PPlanRow k="monthly" sel={plan} onSel={setPlan}/>
        <button onClick={onNext} className="bd-cta" style={{marginTop:6, width:"100%", padding:"18px 0", borderRadius:999, border:"none", background:pT.ink, color:"#fff",
          fontFamily:pFB, fontSize:18, fontWeight:700, cursor:"pointer"}}>Start my 5 free applications</button>
        <p style={{fontSize:14.5, color:"#4B5A5E", textAlign:"center", margin:"4px 0 0", lineHeight:1.5}}>
          You won't be charged today. After your 5th free application, we charge {P_PLANS[plan].note}. <b style={{color:pT.ink}}>Cancel anytime.</b></p>
      </div>
    </div>
  );
}

function PCheckout({ plan, onBack, onDone }) {
  const p = P_PLANS[plan];
  const [method, setMethod] = React.useState("card");
  const [f, setF] = React.useState({ num:"", exp:"", cvc:"", name:"" });
  const [agree, setAgree] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const u = (k,v) => setF(x=>({...x, [k]:v}));
  const fmtNum = v => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const fmtExp = v => { const d=v.replace(/\D/g,"").slice(0,4); return d.length>2 ? d.slice(0,2)+" / "+d.slice(2) : d; };
  const cardOk = f.num.replace(/\s/g,"").length===16 && f.exp.length===7 && f.cvc.length>=3 && f.name.trim().length>1;
  const ok = agree && (method==="apple" || cardOk);
  const go = () => { if(!ok || busy) return; setBusy(true); setTimeout(onDone, 1100); };
  const inp = { width:"100%", boxSizing:"border-box", border:"none", outline:"none", padding:"16px 16px", fontFamily:pFB, fontSize:15.5, color:pT.ink, background:"transparent" };
  const row = (l,v,big) => (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:12, padding: big ? "18px 0 0" : "12px 0"}}>
      <span style={{fontSize: big ? 17 : 15.5, color:"#1F2937"}}>{l}</span>
      <span style={{fontSize: big ? 30 : 15.5, fontWeight: big ? 700 : 500, fontFamily: big ? pFD : pFB, color: big ? "#127A4A" : "#1F2937"}}>{v}</span>
    </div>
  );
  return (
    <div className="pw-co" style={{position:"fixed", inset:0, overflow:"auto", background:"#fff", display:"grid", gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)", zIndex:3}}>
      <div className="pw-co-l" style={{padding:"40px clamp(20px,4vw,56px)", borderRight:"1px solid #EEF0F2", background:"#FCFDFD"}}>
        <div style={{display:"flex", alignItems:"center", gap:14, marginBottom:34}}>
          <button onClick={onBack} aria-label="Back to plans" style={{border:"none", background:"none", cursor:"pointer", padding:6, color:pT.ink, display:"grid", placeItems:"center"}}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
          <img src="assets/bloom-mascot-logo.webp" alt="" style={{width:34, height:34, objectFit:"contain"}}/>
          <span style={{fontSize:17, fontWeight:700, color:pT.ink}}>Bloom</span>
        </div>
        <div style={{maxWidth:500}}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:12}}>
            <span style={{fontSize:17, fontWeight:700, color:"#0B0F14"}}>Bloom {p.name}</span>
            <span style={{fontSize:17, color:"#4B5A5E"}}><b style={{color:"#0B0F14"}}>{p.price}</b> / {p.per}</span>
          </div>
          <p style={{fontSize:14.5, color:"#4B5A5E", margin:"8px 0 20px"}}>AI agent that finds roles that fit you and applies for you, every day.</p>
          <div style={{borderTop:"1px solid #EEF0F2", paddingTop:8}}>
            {row("First 5 applications", "Free")}
            {row("After your 5th application", `${p.price} / ${p.per}`)}
            {row("Due today", "$0.00", true)}
          </div>
        </div>
      </div>
      <div style={{padding:"40px clamp(20px,4vw,56px)"}}>
        <div style={{maxWidth:500, display:"flex", flexDirection:"column", gap:20}}>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
            {[["card","Card"],["apple","Apple Pay"]].map(([k,l])=>(
              <button key={k} onClick={()=>setMethod(k)} aria-pressed={method===k} style={{display:"flex", alignItems:"center", gap:10, padding:"16px 16px", borderRadius:12, cursor:"pointer",
                fontFamily:pFB, fontSize:16, fontWeight:700, color:"#0B0F14", border: method===k ? `2px solid ${pT.ink}` : "1.5px solid #E6E8EC", background: method===k ? "#EEFAFB" : "#fff"}}>
                {k==="card" ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={pT.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
                  : <span style={{background:"#000", color:"#fff", borderRadius:5, padding:"2px 7px", fontSize:12, fontWeight:800}}>Pay</span>}{l}</button>
            ))}
          </div>
          {method==="card" ? (
            <React.Fragment>
              <div>
                <div style={{fontSize:14.5, color:"#374151", marginBottom:8}}>Card information</div>
                <div style={{border:"1.5px solid #E6E8EC", borderRadius:12, overflow:"hidden"}}>
                  <input aria-label="Card number" inputMode="numeric" placeholder="1234 1234 1234 1234" value={f.num} onChange={e=>u("num", fmtNum(e.target.value))} style={{...inp, borderBottom:"1.5px solid #E6E8EC"}}/>
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr"}}>
                    <input aria-label="Expiry date" inputMode="numeric" placeholder="MM / YY" value={f.exp} onChange={e=>u("exp", fmtExp(e.target.value))} style={{...inp, borderRight:"1.5px solid #E6E8EC"}}/>
                    <input aria-label="CVC" inputMode="numeric" placeholder="CVC" value={f.cvc} onChange={e=>u("cvc", e.target.value.replace(/\D/g,"").slice(0,4))} style={inp}/>
                  </div>
                </div>
              </div>
              <div>
                <div style={{fontSize:14.5, color:"#374151", marginBottom:8}}>Cardholder name</div>
                <input aria-label="Cardholder name" placeholder="Name on card" value={f.name} onChange={e=>u("name", e.target.value)} style={{...inp, border:"1.5px solid #E6E8EC", borderRadius:12}}/>
              </div>
              <button onClick={()=>setF({num:"4242 4242 4242 4242", exp:"12 / 29", cvc:"123", name:"Vinodh Kumar"})} style={{alignSelf:"flex-start", border:"none", background:"none", padding:0,
                cursor:"pointer", fontFamily:pFB, fontSize:14, fontWeight:700, color:"#0A6E6E", textDecoration:"underline"}}>Fill test card (demo)</button>
            </React.Fragment>
          ) : (
            <div style={{fontSize:14.5, color:"#4B5A5E", lineHeight:1.5, background:"#F7F8FA", borderRadius:12, padding:"16px 18px"}}>You'll confirm with Face ID or Touch ID. Nothing is charged today.</div>
          )}
          <label style={{display:"flex", gap:12, alignItems:"flex-start", cursor:"pointer", fontSize:14.5, color:"#1F2937", lineHeight:1.55}}>
            <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} style={{width:20, height:20, marginTop:2, accentColor:pT.ink, flexShrink:0}}/>
            I agree that Bloom will charge {p.agree} until I cancel. I can cancel anytime in Plan & Billing.</label>
          <div style={{display:"flex", alignItems:"center", justifyContent:"center", gap:7, fontSize:14.5, fontWeight:700, color:"#127A4A"}}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>
            Secure · PCI DSS Compliant</div>
          <button onClick={go} disabled={!ok || busy} className={ok ? "bd-cta" : undefined} style={{width:"100%", padding:"17px 0", borderRadius:999, border:"none", fontFamily:pFB, fontSize:17, fontWeight:700,
            cursor: ok ? "pointer" : "not-allowed", background: ok ? (method==="apple" ? "#000" : pT.ink) : "#E5E7EB", color: ok ? "#fff" : "#6B7280"}}>
            {busy ? "Confirming…" : method==="apple" ? "Continue with Apple Pay · $0 today" : "Start free · $0 today"}</button>
          <p style={{fontSize:13, color:"#6B7280", textAlign:"center", lineHeight:1.55, margin:0}}>This order is processed by our online reseller and Merchant of Record, Dodo Payments, who also handles order inquiries and returns.</p>
          <div style={{display:"flex", justifyContent:"center", gap:16, fontSize:13.5, color:"#6B7280"}}><b style={{color:"#0B0F14"}}>Dodo Payments</b><span>Privacy</span><span>Terms</span></div>
        </div>
      </div>
    </div>
  );
}

function PaywallFlow({ st, onDone }) {
  const [step, setStep] = React.useState(0);
  const [plan, setPlan] = React.useState("quarterly");
  React.useEffect(()=>{ window.scrollTo(0,0); }, [step]);
  return (
    <div style={{position:"fixed", inset:0, overflow:"auto", background:P_BG, fontFamily:pFB, color:pT.ink, zIndex:200}}>
      {step===0 && <PConfetti/>}
      {step<2 ? (
        <div style={{minHeight:"100%", display:"flex", justifyContent:"center", padding:"32px 18px 48px", boxSizing:"border-box"}}>
          {step===0 ? <PMatches st={st} onNext={()=>setStep(1)}/> : <PPlans plan={plan} setPlan={setPlan} onBack={()=>setStep(0)} onNext={()=>setStep(2)}/>}
        </div>
      ) : <PCheckout plan={plan} onBack={()=>setStep(1)} onDone={()=>onDone(plan)}/>}
      <style>{`.pw-bit{position:absolute;top:-20px;animation:pwFall linear infinite;opacity:.9}
@keyframes pwFall{to{transform:translateY(105vh) rotate(540deg)}}
.pw-row{animation:pwIn .45s cubic-bezier(.2,.8,.2,1) both}@keyframes pwIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.pw-pulse{animation:pwP 1.6s ease-in-out infinite}@keyframes pwP{50%{opacity:.35}}
@media (max-width:760px){.pw-co{grid-template-columns:minmax(0,1fr)!important}.pw-co-l{border-right:none!important;border-bottom:1px solid #EEF0F2}}
@media (prefers-reduced-motion:reduce){.pw-bit{display:none}.pw-row,.pw-pulse{animation:none}}`}</style>
    </div>
  );
}
Object.assign(window, { PaywallFlow });
