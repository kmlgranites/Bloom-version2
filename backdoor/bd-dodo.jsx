// =====================================================================
// Bloom V2 · Plan & billing with Dodo Payments (checkout, card, plan changes)
// Only active when the page sets window.BLOOM_DODO = true.
// =====================================================================
(function(){
const INK = "#022F36", MUT = "#5B6573", HAIR = "#E6E8EC", TEAL = "#0A6E6E";
const FD = window.fontDisplay || "'Filson Soft','Nunito','Proxima Soft',system-ui,sans-serif";
const FB = window.fontBody || "'Proxima Soft',system-ui,sans-serif";
const PLAN = {
  monthly:   { name:"Monthly",   price:"$19", amount:"$19.00", per:"month",    perShort:"/mo",   quota:"300 applications a month",       cap:300, renew:"Renews every month at $19.00." },
  quarterly: { name:"Quarterly", price:"$49", amount:"$49.00", per:"3 months", perShort:"/3 mo", quota:"900 applications over 3 months", cap:900, renew:"Renews every 3 months at $49.00." },
};
const RENEW_DATE = "Jan 3, 2027";

const S = {
  card: { background:"#fff", border:`1px solid ${HAIR}`, borderRadius:16, padding:"22px 28px" },
  h2: { fontFamily:FD, fontWeight:700, fontSize:17, color:INK },
  lbl: { fontSize:11.5, fontWeight:800, color:MUT, letterSpacing:".07em", marginBottom:5 },
  row: { display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, padding:"14px 0", borderBottom:`1px solid ${HAIR}`, flexWrap:"wrap" },
  btn: { display:"inline-flex", alignItems:"center", justifyContent:"center", gap:7, padding:"10px 20px", borderRadius:999, border:"none", background:INK, color:"#fff", fontFamily:FB, fontSize:14.5, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap" },
  btn2: { display:"inline-flex", alignItems:"center", justifyContent:"center", gap:7, padding:"9px 18px", borderRadius:999, border:`1.5px solid ${HAIR}`, background:"#fff", color:INK, fontFamily:FB, fontSize:14, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap" },
  link: { fontSize:14, fontWeight:700, color:TEAL, cursor:"pointer", background:"none", border:"none", padding:0, fontFamily:FB, flexShrink:0 },
};

const Lock = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
const Check = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>;
const X = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>;
const Ext = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>;
const Dl = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>;
const Alert = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" style={{flexShrink:0, marginTop:1}}><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg>;

function Brand({ name }) {
  return <span style={{display:"inline-grid", placeItems:"center", width:42, height:28, borderRadius:6, border:`1px solid ${HAIR}`, background:"#F7F8FA", fontSize:10.5, fontWeight:800, letterSpacing:".04em", color:INK, flexShrink:0}}>{name}</span>;
}
function Pill({ tone, children }) {
  const c = { green:["#EAF7EF","#1F6B45"], amber:["#FBEFCB","#7A5A00"], red:["#FBE3E1","#B3261E"], grey:["#F1F3F4",MUT] }[tone];
  return <span style={{display:"inline-flex", alignItems:"center", gap:6, padding:"3px 10px", borderRadius:999, background:c[0], color:c[1], fontSize:12.5, fontWeight:700, whiteSpace:"nowrap"}}>{children}</span>;
}
function Radio({ on }) {
  return <span style={{width:18, height:18, marginTop:1, borderRadius:"50%", flexShrink:0, boxSizing:"border-box", border: on ? `5px solid ${INK}` : "1.5px solid #C9CFD1"}}/>;
}
const choice = on => ({ display:"flex", alignItems:"flex-start", gap:12, width:"100%", padding:"13px 14px", borderRadius:12, cursor:"pointer", fontFamily:FB, color:INK, textAlign:"left",
  border: on ? `1.5px solid ${INK}` : `1.5px solid ${HAIR}`, background: on ? "#F2FBFB" : "#fff" });

function Field({ label, value, placeholder, half, onChange }) {
  return (
    <label style={{display:"flex", flexDirection:"column", gap:6, flex: half ? "1 1 140px" : "1 1 100%", minWidth:0}}>
      <span style={{fontSize:13, fontWeight:700, color:INK}}>{label}</span>
      <input value={value} placeholder={placeholder} onChange={e=>onChange && onChange(e.target.value)} readOnly={!onChange}
        style={{padding:"11px 13px", border:`1.5px solid ${HAIR}`, borderRadius:10, background:"#fff", fontFamily:FB, fontSize:14.5, fontWeight:500, color:INK, outline:"none", minWidth:0}}/>
    </label>
  );
}
function DodoFooter() {
  return (
    <div style={{display:"flex", alignItems:"center", justifyContent:"center", gap:10, flexWrap:"wrap", paddingTop:14, borderTop:`1px solid ${HAIR}`, fontSize:12, fontWeight:600, color:MUT}}>
      <span style={{display:"inline-flex", alignItems:"center", gap:5}}><Lock/>Powered by Dodo Payments</span><span aria-hidden="true">·</span>
      <span style={{textDecoration:"underline"}}>Terms of sale</span><span aria-hidden="true">·</span><span style={{textDecoration:"underline"}}>Privacy</span>
    </div>
  );
}
function FrameNote() {
  return <div style={{display:"flex", alignItems:"center", gap:7, fontSize:12.5, fontWeight:600, color:MUT}}><Lock/>Card details go straight to Dodo Payments. Bloom never sees your card number.</div>;
}
function Toast({ msg, onDone }) {
  React.useEffect(()=>{ if(!msg) return; const t=setTimeout(onDone, 4000); return ()=>clearTimeout(t); }, [msg]);
  if (!msg) return null;
  return (
    <div role="status" style={{position:"fixed", right:22, bottom:22, maxWidth:"calc(100vw - 44px)", zIndex:95, display:"flex", alignItems:"center", gap:10, background:INK, color:"#fff",
      borderRadius:14, padding:"13px 18px", fontSize:14, fontWeight:700, boxShadow:"0 12px 30px rgba(2,47,54,.3)", fontFamily:FB}}>
      <span style={{display:"inline-grid", placeItems:"center", width:20, height:20, borderRadius:"50%", background:"#5AEBEB", color:INK, flexShrink:0}}><Check/></span>{msg}
    </div>
  );
}
function Modal({ title, sub, onClose, width = 520, children }) {
  React.useEffect(()=>{ const h=e=>{ if(e.key==="Escape") onClose(); }; window.addEventListener("keydown", h); return ()=>window.removeEventListener("keydown", h); }, []);
  return (
    <div onClick={e=>{ if(e.target===e.currentTarget) onClose(); }} style={{position:"fixed", inset:0, display:"grid", placeItems:"center", zIndex:90, padding:16, background:"rgba(2,30,36,.45)", fontFamily:FB}}>
      <div role="dialog" aria-modal="true" aria-label={title} style={{width:"100%", maxWidth:width, maxHeight:"92vh", overflow:"auto", background:"#fff", borderRadius:22, padding:"26px 28px 22px",
        boxSizing:"border-box", display:"flex", flexDirection:"column", gap:18, boxShadow:"0 24px 60px rgba(2,30,36,.25)", color:INK}}>
        <div style={{display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:16}}>
          <div><div style={{fontFamily:FD, fontWeight:700, fontSize:21}}>{title}</div>
            {sub && <div style={{fontSize:14, fontWeight:500, color:MUT, marginTop:5, lineHeight:1.45}}>{sub}</div>}</div>
          <button onClick={onClose} aria-label="Close" style={{display:"grid", placeItems:"center", width:34, height:34, borderRadius:"50%", background:"#F1F3F4", color:INK, border:"none", cursor:"pointer", flexShrink:0}}><X/></button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ------------------------------------------------------------ card picker (Dodo frame, payment-method mode)
function CardPicker({ card, saveLabel, note, onSave }) {
  const [useNew, setUseNew] = React.useState(true);
  const [num, setNum] = React.useState("5454 5454 5454 5454");
  const [exp, setExp] = React.useState("11 / 30");
  const [cvc, setCvc] = React.useState("•••");
  const [name, setName] = React.useState("Vinodh Kumar");
  const save = () => onSave(useNew ? { brand: /^4/.test(num) ? "VISA" : "MC", label: /^4/.test(num) ? "Visa" : "Mastercard", last4: num.replace(/\D/g,"").slice(-4) || "5454", exp: exp.replace(/\s/g,"") } : card);
  return (
    <React.Fragment>
      <FrameNote/>
      <div aria-label="Dodo Payments secure frame" style={{border:`1px solid ${HAIR}`, borderRadius:16, padding:18, display:"flex", flexDirection:"column", gap:12}}>
        <div role="radiogroup" aria-label="Payment method" style={{display:"flex", flexDirection:"column", gap:8}}>
          <button type="button" role="radio" aria-checked={!useNew} onClick={()=>setUseNew(false)} style={{...choice(!useNew), alignItems:"center", fontSize:14.5, fontWeight:700}}>
            <Radio on={!useNew}/><Brand name={card.brand}/><span style={{flex:1}}>{card.label} ending {card.last4}</span><span style={{fontSize:12.5, fontWeight:600, color:MUT}}>Saved</span></button>
          <button type="button" role="radio" aria-checked={useNew} onClick={()=>setUseNew(true)} style={{...choice(useNew), alignItems:"center", fontSize:14.5, fontWeight:700}}>
            <Radio on={useNew}/><span style={{flex:1}}>Add a new card</span></button>
        </div>
        {useNew && (
          <div style={{display:"flex", flexDirection:"column", gap:12}}>
            <Field label="Card number" value={num} onChange={setNum}/>
            <div style={{display:"flex", gap:12, flexWrap:"wrap"}}><Field label="Expiry" value={exp} onChange={setExp} half/><Field label="CVC" value={cvc} onChange={setCvc} half/></div>
            <Field label="Name on card" value={name} onChange={setName}/>
          </div>
        )}
        <div style={{fontSize:13, fontWeight:500, color:MUT, lineHeight:1.45}}>{note}</div>
        <button onClick={save} style={{...S.btn, width:"100%", padding:"13px 20px"}}><Lock/>{saveLabel}</button>
        <DodoFooter/>
      </div>
    </React.Fragment>
  );
}

// ------------------------------------------------------------ checkout (Dodo inline checkout)
function DodoCheckout({ plan: plan0, onClose, onPaid }) {
  const [plan, setPlan] = React.useState(plan0 === "quarterly" ? "quarterly" : "monthly");
  const [method, setMethod] = React.useState("card");
  const [step, setStep] = React.useState("form"); // form | bank | failed | success
  const [num, setNum] = React.useState(""); const [exp, setExp] = React.useState(""); const [cvc, setCvc] = React.useState(""); const [name, setName] = React.useState("");
  const P = PLAN[plan];
  React.useEffect(()=>{ if(step==="failed"){ setNum("4000 0000 0000 9995"); setExp("08 / 29"); setCvc("•••"); setName("Vinodh Kumar"); } }, [step]);
  const planBtn = on => ({ display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, width:"100%", padding:"16px 18px", borderRadius:14, cursor:"pointer", fontFamily:FB, color:INK, textAlign:"left",
    border: on ? `2px solid ${INK}` : `2px solid ${HAIR}`, background: on ? "#F2FBFB" : "#fff" });
  const tab = on => ({ display:"flex", flexDirection:"column", alignItems:"flex-start", gap:6, padding:"11px 12px", borderRadius:10, cursor:"pointer", fontFamily:FB, fontSize:13.5, fontWeight:700, color:INK, textAlign:"left",
    border: on ? `1.5px solid ${INK}` : `1.5px solid ${HAIR}`, background: on ? "#F2FBFB" : "#fff" });
  const pay = () => setStep("bank");
  const PayBtn = ({ label, black }) => <button onClick={pay} style={{...S.btn, width:"100%", padding:"14px 20px", fontSize:15.5, background: black ? "#000" : INK}}>{!black && <Lock/>}{label}</button>;

  if (step === "success") return (
    <div style={{position:"fixed", inset:0, zIndex:80, overflow:"auto", background:"linear-gradient(180deg,#EAF6F6 0%,#F7F8FA 300px)", fontFamily:FB, color:INK, display:"flex", flexDirection:"column"}}>
      <div style={{padding:"18px clamp(16px,4vw,40px)"}}><img src="assets/bloom-logo.svg" alt="bloom" style={{height:24, width:"auto", display:"block"}}/></div>
      <div style={{flex:1, display:"grid", placeItems:"center", padding:"16px clamp(16px,4vw,40px) 56px"}}>
        <div style={{width:"100%", maxWidth:520, background:"#fff", borderRadius:24, padding:"34px clamp(20px,5vw,36px) 28px", boxSizing:"border-box", display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:14,
          boxShadow:"0 6px 13px rgba(0,0,0,.04), 0 1px 3px rgba(143,143,143,.18), 0 0 0 1px #EAEAEA"}}>
          <img src="assets/bloom-mascot-logo.webp" alt="" style={{width:64, height:64, objectFit:"contain"}}/>
          <div style={{fontFamily:FD, fontWeight:700, fontSize:26, letterSpacing:"-0.02em"}}>You're on {P.name}</div>
          <div style={{fontSize:15, fontWeight:500, color:MUT, lineHeight:1.5}}>{P.quota}. Bloom is already back to applying for you.</div>
          <div style={{width:"100%", border:`1px solid ${HAIR}`, borderRadius:14, padding:"4px 16px", textAlign:"left", marginTop:6}}>
            {[["Paid today", P.amount], ["Next charge", `${P.amount} on ${plan==="quarterly" ? "Mar 3, 2027" : RENEW_DATE}`]].map(([a,b])=>(
              <div key={a} style={{display:"flex", justifyContent:"space-between", gap:12, padding:"11px 0", borderBottom:`1px solid ${HAIR}`, fontSize:14}}><span style={{color:MUT, fontWeight:600}}>{a}</span><span style={{fontWeight:700}}>{b}</span></div>
            ))}
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:12, padding:"11px 0", fontSize:14}}><span style={{color:MUT, fontWeight:600}}>Saved for renewals</span>
              <span style={{display:"inline-flex", alignItems:"center", gap:8, fontWeight:700}}><Brand name="VISA"/>•••• 4242</span></div>
          </div>
          <div style={{fontSize:13, fontWeight:500, color:MUT}}>Receipt sent to vinodh@gmail.com</div>
          <div style={{display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center", width:"100%", marginTop:4}}>
            <button onClick={()=>onPaid(plan, "dash")} style={{...S.btn, flex:"1 1 180px", padding:"13px 20px"}}>Go to dashboard</button>
            <button onClick={()=>onPaid(plan, "billing")} style={{...S.btn2, flex:"1 1 160px", padding:"12px 18px"}}>View billing</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{position:"fixed", inset:0, zIndex:80, overflow:"auto", background:"linear-gradient(180deg,#EAF6F6 0%,#F7F8FA 260px)", fontFamily:FB, color:INK}}>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, padding:"18px clamp(16px,4vw,40px)"}}>
        <img src="assets/bloom-logo.svg" alt="bloom" style={{height:24, width:"auto", display:"block"}}/>
        <button onClick={onClose} style={{...S.btn2, padding:"8px 14px", fontSize:13.5}}><X/>Close</button>
      </div>
      <div style={{maxWidth:1080, margin:"0 auto", padding:"8px clamp(16px,4vw,40px) 56px", display:"flex", flexWrap:"wrap", gap:28, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 340px", minWidth:0, display:"flex", flexDirection:"column", gap:18}}>
          <button onClick={onClose} style={{...S.link, color:MUT, fontSize:13.5, alignSelf:"flex-start"}}>← Back to plans</button>
          <div><div style={{fontFamily:FD, fontWeight:700, fontSize:"clamp(28px,4vw,36px)", letterSpacing:"-0.02em", lineHeight:1.1}}>Start your plan</div>
            <div style={{fontSize:15, fontWeight:500, color:MUT, marginTop:8, lineHeight:1.5}}>Bloom keeps applying for you as soon as your payment goes through.</div></div>
          <div role="radiogroup" aria-label="Plan" style={{display:"flex", flexDirection:"column", gap:10}}>
            {["monthly","quarterly"].map(k=>(
              <button key={k} role="radio" aria-checked={plan===k} onClick={()=>step==="form"||step==="failed" ? setPlan(k) : null} style={planBtn(plan===k)}>
                <span style={{display:"flex", flexDirection:"column", gap:3}}>
                  <span style={{display:"flex", alignItems:"center", gap:8, fontSize:15, fontWeight:800, letterSpacing:".04em"}}>{PLAN[k].name.toUpperCase()}{k==="quarterly" && <Pill tone="green">Save 14%</Pill>}</span>
                  <span style={{fontSize:13.5, fontWeight:500, color:MUT}}>{PLAN[k].quota}</span></span>
                <span style={{fontFamily:FD, fontSize:22, fontWeight:700}}>{PLAN[k].price}<span style={{fontFamily:FB, fontSize:13, fontWeight:600, color:MUT}}> {PLAN[k].perShort}</span></span>
              </button>
            ))}
          </div>
          <div style={{...S.card, padding:"18px 22px", display:"flex", flexDirection:"column", gap:10, fontSize:14.5}}>
            <div style={{display:"flex", justifyContent:"space-between", gap:12}}><span style={{fontWeight:600}}>Bloom {P.name} · {plan==="quarterly" ? "3 months" : "1 month"}</span><span style={{fontWeight:700}}>{P.amount}</span></div>
            <div style={{display:"flex", justifyContent:"space-between", gap:12, color:MUT, fontWeight:500}}><span>Tax</span><span>Calculated by country</span></div>
            <div style={{display:"flex", justifyContent:"space-between", gap:12, paddingTop:10, borderTop:`1px solid ${HAIR}`, fontWeight:800, fontSize:16}}><span>Due today</span><span>{P.amount}</span></div>
            <div style={{fontSize:13, fontWeight:500, color:MUT, lineHeight:1.45}}>{P.renew} Cancel any time in Settings › Plan &amp; billing. Only submitted applications count.</div>
          </div>
        </div>
        <div style={{flex:"1 1 420px", minWidth:0, display:"flex", flexDirection:"column", gap:10}}>
          <FrameNote/>
          <div aria-label="Dodo Payments secure checkout" style={{background:"#fff", border:`1px solid ${HAIR}`, borderRadius:18, padding:22, display:"flex", flexDirection:"column", gap:16,
            boxShadow:"0 6px 13px rgba(0,0,0,.04), 0 1px 3px rgba(143,143,143,.18)"}}>
            {step === "bank" ? (
              <React.Fragment>
                <div style={{display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:14, padding:"28px 8px 18px"}}>
                  <div className="bd-spin" aria-hidden="true" style={{width:54, height:54, borderRadius:"50%", border:"4px solid #E6F0F1", borderTopColor:INK, boxSizing:"border-box"}}/>
                  <div style={{fontFamily:FD, fontWeight:700, fontSize:20}}>Confirm with your bank</div>
                  <div style={{fontSize:14.5, fontWeight:500, color:MUT, lineHeight:1.5, maxWidth:340}}>Your bank opened a verification page. Approve the <b style={{color:INK}}>{P.amount}</b> payment there, and you'll come right back here.</div>
                  <div style={{display:"flex", alignItems:"center", gap:10, padding:"10px 14px", borderRadius:12, background:"#F7F8FA", fontSize:13.5, fontWeight:600}}><Brand name="VISA"/>Visa ending 4242</div>
                  <div style={{fontSize:13, fontWeight:500, color:MUT}}>Don't close or refresh this page.</div>
                </div>
                <div style={{display:"flex", flexDirection:"column", gap:8, padding:12, border:`1px dashed ${INK}`, borderRadius:12, background:"#FFFCF6"}}>
                  <div style={{fontSize:11.5, fontWeight:800, letterSpacing:".08em", color:MUT}}>PROTOTYPE · BANK RESULT</div>
                  <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                    <button onClick={()=>setStep("success")} style={{...S.btn, flex:"1 1 140px"}}>Bank approves</button>
                    <button onClick={()=>setStep("failed")} style={{...S.btn2, flex:"1 1 140px"}}>Bank declines</button>
                  </div>
                </div>
              </React.Fragment>
            ) : (
              <React.Fragment>
                <Field label="Email" value="vinodh@gmail.com"/>
                <div style={{display:"flex", gap:12, flexWrap:"wrap"}}><Field label="Country" value="India" half/><Field label="PIN / ZIP code" value="600119" half/></div>
                <div style={{fontSize:13, fontWeight:800, letterSpacing:".06em", color:MUT, marginTop:4}}>PAY WITH</div>
                <div role="radiogroup" aria-label="Payment method" style={{display:"grid", gridTemplateColumns:"repeat(3, minmax(0, 1fr))", gap:8}}>
                  {[["card","Card"],["upi","UPI"],["gpay","Google Pay"]].map(([k,l])=>(
                    <button key={k} role="radio" aria-checked={method===k} onClick={()=>setMethod(k)} style={tab(method===k)}>{l}</button>
                  ))}
                </div>
                {step === "failed" && (
                  <div role="alert" style={{display:"flex", gap:9, alignItems:"flex-start", background:"#FDF1EF", border:"1px solid #F3C6C1", color:"#B3261E", borderRadius:10, padding:"11px 13px", fontSize:13.5, fontWeight:600, lineHeight:1.4}}>
                    <Alert/>Your card was declined. Nothing was charged. Try another card, or pay with UPI or Google Pay.</div>
                )}
                {method === "card" && (
                  <div style={{display:"flex", flexDirection:"column", gap:12}}>
                    <Field label="Card number" value={num} placeholder="1234 1234 1234 1234" onChange={setNum}/>
                    <div style={{display:"flex", gap:12, flexWrap:"wrap"}}><Field label="Expiry" value={exp} placeholder="MM / YY" onChange={setExp} half/><Field label="CVC" value={cvc} placeholder="CVC" onChange={setCvc} half/></div>
                    <Field label="Name on card" value={name} placeholder="Name on card" onChange={setName}/>
                    <PayBtn label={`Subscribe · ${P.amount}`}/>
                  </div>
                )}
                {method === "upi" && (
                  <div style={{display:"flex", flexDirection:"column", gap:12}}>
                    <Field label="UPI ID" value="" placeholder="yourname@okbank" onChange={()=>{}}/>
                    <div style={{fontSize:13, fontWeight:500, color:MUT, lineHeight:1.45}}>You will approve the payment in your UPI app. Renewals need an AutoPay mandate, which your app will ask for.</div>
                    <PayBtn label={`Subscribe · ${P.amount}`}/>
                  </div>
                )}
                {method === "gpay" && (
                  <div style={{display:"flex", flexDirection:"column", gap:12}}>
                    <PayBtn label="Pay with Google Pay" black/>
                    <div style={{fontSize:13, fontWeight:500, color:MUT, textAlign:"center"}}>A Google Pay sheet opens to confirm.</div>
                  </div>
                )}
              </React.Fragment>
            )}
            <DodoFooter/>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------ Plan & billing panel
const INVOICES = [["Dec 3, 2026","$19.00"],["Nov 3, 2026","$19.00"],["Oct 3, 2026","$19.00"]];

function DodoBillingPanel({ st = {}, set = ()=>{} }) {
  const plan = st.plan || "free";
  const used = st.freeUsed || 0;
  const FREE = 5;
  const [modal, setModal] = React.useState(null); // update | change | cancel | reactivate
  const [toast, setToast] = React.useState(null);
  const [later, setLater] = React.useState(false);
  const [cancelNow, setCancelNow] = React.useState(false);
  const [reason, setReason] = React.useState(null);
  const card = st.card || { brand:"VISA", label:"Visa", last4:"4242", exp:"08/29" };
  const billing = st.billing || "active"; // active | ending | hold
  const invoices = st.invoices || INVOICES;

  if (plan === "free") return (
    <div style={{display:"flex", flexDirection:"column", gap:24}}>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, flexWrap:"wrap", background:"#fff", border:`1px solid ${HAIR}`, borderRadius:16, padding:"20px 24px"}}>
        <div><div style={{fontSize:15, fontWeight:700, color:INK}}>Free plan</div>
          <div style={{fontSize:14, fontWeight:500, color:MUT, marginTop:4}}>{Math.min(used,FREE)} of {FREE} free applications used{used>=FREE ? ". Bloom has paused." : ""}</div></div>
        <button onClick={()=>window.dispatchEvent(new CustomEvent("bloom:plans"))} className="bd-cta" style={S.btn}>See plans</button>
      </div>
      <div style={S.card}>
        <div style={{...S.h2, marginBottom:6}}>Billing</div>
        <div style={S.row}>
          <div><div style={S.lbl}>PAYMENT METHOD</div><div style={{fontSize:14, fontWeight:600, color:INK}}>No card on file</div>
            <div style={{fontSize:13, fontWeight:500, color:MUT, marginTop:3}}>Your card is saved when you start a plan.</div></div>
          <button onClick={()=>set({checkoutPlan:"monthly"})} style={S.link}>Add card</button>
        </div>
        <div style={{...S.row, borderBottom:"none"}}>
          <div><div style={S.lbl}>BILLING EMAIL</div><div style={{fontSize:14, fontWeight:600, color:INK}}>vinodh@gmail.com</div></div>
          <button style={S.link}>Edit</button>
        </div>
      </div>
    </div>
  );

  const P = PLAN[plan] || PLAN.monthly;
  const other = plan === "quarterly" ? "monthly" : "quarterly";
  const usedNow = 42;
  const pct = Math.round(usedNow / P.cap * 100);
  const renew = billing === "ending" ? `Ends ${RENEW_DATE} · no more charges` : billing === "hold" ? "Payment due Dec 3, 2026" : `Renews ${plan==="quarterly" ? "Mar 13, 2027" : RENEW_DATE}`;
  const reactivate = c => { set({ billing:"active", card:c, invoices:[["Dec 3, 2026","$19.00"], ...INVOICES.slice(1)] }); setModal(null); setToast("Paid $19.00. Your plan is active and Bloom is applying again."); };

  return (
    <div style={{display:"flex", flexDirection:"column", gap:20, minWidth:0, fontFamily:FB, color:INK}}>
      {billing === "hold" && (
        <div role="status" style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, flexWrap:"wrap", background:"#FDF1EF", border:"1px solid #F3C6C1", borderRadius:16, padding:"16px 20px"}}>
          <div style={{minWidth:0}}><div style={{fontSize:15, fontWeight:700, color:"#B3261E"}}>Payment failed. Bloom has paused applying.</div>
            <div style={{fontSize:13.5, fontWeight:500, color:INK, marginTop:3, lineHeight:1.45}}>We couldn't charge {card.label} ending {card.last4} for your Dec 3 renewal. Update your card to pay $19.00 and pick up where you left off.</div></div>
          <button onClick={()=>setModal("reactivate")} style={{...S.btn, background:"#B3261E"}}>Update card</button>
        </div>
      )}
      {billing === "ending" && (
        <div role="status" style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, flexWrap:"wrap", background:"#FDF7E6", border:"1px solid #F2DDA4", borderRadius:16, padding:"16px 20px"}}>
          <div style={{minWidth:0}}><div style={{fontSize:15, fontWeight:700, color:"#7A5A00"}}>Your plan ends on {RENEW_DATE}</div>
            <div style={{fontSize:13.5, fontWeight:500, color:INK, marginTop:3, lineHeight:1.45}}>Bloom keeps applying until then. After that you move to the Free plan. You won't be charged again.</div></div>
          <button onClick={()=>{ set({billing:"active"}); setToast("Your plan will renew as usual."); }} style={S.btn}>Keep my plan</button>
        </div>
      )}

      <div style={{...S.card, display:"flex", flexDirection:"column", gap:16}}>
        <div style={{display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:16, flexWrap:"wrap"}}>
          <div>
            <div style={{display:"flex", alignItems:"center", gap:10, flexWrap:"wrap"}}><span style={S.h2}>{P.name} plan</span>
              {billing==="active" ? <Pill tone="green">Active</Pill> : billing==="ending" ? <Pill tone="amber">Ends {RENEW_DATE}</Pill> : <Pill tone="red">On hold</Pill>}</div>
            <div style={{fontSize:14, fontWeight:500, color:MUT, marginTop:5}}><b style={{color:INK, fontWeight:700}}>{P.price}</b> / {P.per} · {renew}</div>
          </div>
          <div style={{display:"flex", alignItems:"center", gap:14, flexWrap:"wrap"}}>
            {billing === "hold" ? (
              <React.Fragment>
                <button onClick={()=>setModal("reactivate")} style={S.btn}>Update card</button>
                <button onClick={()=>reactivate(card)} style={S.btn2}>Retry payment</button>
              </React.Fragment>
            ) : billing === "ending" ? (
              <button onClick={()=>{ set({billing:"active"}); setToast("Your plan will renew as usual."); }} style={S.btn}>Keep my plan</button>
            ) : (
              <React.Fragment>
                <button onClick={()=>{ setLater(false); setModal("change"); }} style={S.btn2}>Change plan</button>
                <button onClick={()=>{ setCancelNow(false); setReason(null); setModal("cancel"); }} style={{...S.link, color:MUT}}>Cancel plan</button>
              </React.Fragment>
            )}
          </div>
        </div>
        <div>
          <div style={{display:"flex", justifyContent:"space-between", fontSize:13, fontWeight:700, marginBottom:7}}><span>{usedNow} of {P.cap} applications used{plan==="quarterly" ? "" : " this month"}</span><span style={{color:MUT}}>{P.cap-usedNow} left</span></div>
          <div role="progressbar" aria-valuemin={0} aria-valuemax={P.cap} aria-valuenow={usedNow} aria-label="Applications used" style={{height:8, borderRadius:999, background:"#EEF0F1", overflow:"hidden"}}>
            <div style={{width:pct+"%", height:"100%", borderRadius:999, background:INK}}/></div>
        </div>
      </div>

      <div style={S.card}>
        <div style={{...S.h2, marginBottom:6}}>Payment method</div>
        <div style={S.row}>
          <div style={{display:"flex", alignItems:"center", gap:12, minWidth:0}}><Brand name={card.brand}/>
            <div><div style={{display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", fontSize:14.5, fontWeight:700}}>{card.label} ending {card.last4}{billing==="hold" && <Pill tone="red">Declined Dec 3</Pill>}</div>
              <div style={{fontSize:13, fontWeight:500, color:MUT, marginTop:2}}>Expires {card.exp} · Used for renewals</div></div></div>
          <button onClick={()=>setModal(billing==="hold" ? "reactivate" : "update")} style={S.link}>Update card</button>
        </div>
        <div style={{fontSize:13, fontWeight:500, color:MUT, paddingTop:12, display:"flex", gap:7, alignItems:"center"}}><Lock/>Cards are stored by Dodo Payments, our payment partner.</div>
      </div>

      <div style={S.card}>
        <div style={{...S.h2, marginBottom:6}}>Billing details</div>
        <div style={S.row}><div><div style={S.lbl}>BILLING EMAIL</div><div style={{fontSize:14, fontWeight:600}}>vinodh@gmail.com</div></div></div>
        <div style={S.row}><div><div style={S.lbl}>BILLING ADDRESS</div><div style={{fontSize:14, fontWeight:600}}>Chennai, Tamil Nadu 600119, India</div></div></div>
        <div style={{...S.row, borderBottom:"none", paddingBottom:0}}>
          <div style={{fontSize:13.5, fontWeight:500, color:MUT, maxWidth:440}}>Change your billing name, address or tax ID in the billing portal.</div>
          <a href="https://customer.dodopayments.com" target="_blank" rel="noopener noreferrer" style={{...S.btn2, textDecoration:"none"}}>Open billing portal <Ext/></a>
        </div>
      </div>

      <div style={S.card}>
        <div style={{...S.h2, marginBottom:4}}>Invoices</div>
        <div style={{overflowX:"auto"}}><div style={{minWidth:440}}>
          {invoices.map(([d,a,status], i)=>(
            <div key={i} style={{display:"grid", gridTemplateColumns:"minmax(0,1.2fr) minmax(0,1fr) auto auto", gap:14, alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${HAIR}`, fontSize:14}}>
              <span style={{fontWeight:600}}>{d}</span><span style={{color:MUT, fontWeight:500}}>{P.name} plan</span><span style={{fontWeight:700}}>{a}</span>
              <span style={{display:"inline-flex", alignItems:"center", gap:10}}>{status==="Failed" ? <Pill tone="red">Failed</Pill> : <Pill tone="green">Paid</Pill>}
                <button aria-label={`Download invoice for ${d}`} style={{display:"grid", placeItems:"center", width:32, height:32, borderRadius:8, border:`1px solid ${HAIR}`, background:"#fff", color:INK, cursor:"pointer"}}><Dl/></button></span>
            </div>
          ))}
        </div></div>
      </div>

      {modal === "update" && (
        <Modal title="Update payment method" sub={`No charge now. Your next renewal on ${RENEW_DATE} uses the card you choose.`} onClose={()=>setModal(null)}>
          <CardPicker card={card} saveLabel="Save card" note="Your bank may ask you to confirm this card. Bloom never sees the full card number."
            onSave={c=>{ set({card:c}); setModal(null); setToast(`Card updated. Your next renewal uses ${c.label} ending ${c.last4}.`); }}/>
        </Modal>
      )}
      {modal === "reactivate" && (
        <Modal title="Update card and pay" sub={<span>Your Dec 3 renewal of <b style={{color:INK}}>$19.00</b> is due. We'll charge it to the card you pick and restart your plan right away.</span>} onClose={()=>setModal(null)}>
          <CardPicker card={card} saveLabel="Pay $19.00 and reactivate" note="If this payment fails too, your plan stays on hold and nothing is applied for you." onSave={reactivate}/>
        </Modal>
      )}
      {modal === "change" && (
        <Modal title="Change plan" sub={`Move to ${PLAN[other].name}: ${PLAN[other].quota}.`} onClose={()=>setModal(null)}>
          <div style={{display:"flex", alignItems:"center", gap:10, flexWrap:"wrap", fontSize:14.5, fontWeight:700}}><Pill tone="grey">{P.name} · {P.price}{P.perShort}</Pill><span aria-hidden="true">→</span><Pill tone="green">{PLAN[other].name} · {PLAN[other].price} {PLAN[other].perShort}</Pill></div>
          <div role="radiogroup" aria-label="When to switch" style={{display:"flex", flexDirection:"column", gap:8}}>
            <button role="radio" aria-checked={!later} onClick={()=>setLater(false)} style={choice(!later)}><Radio on={!later}/><span><span style={{display:"block", fontSize:14.5, fontWeight:700}}>Switch now</span>
              <span style={{display:"block", fontSize:13, fontWeight:500, color:MUT, marginTop:2}}>Pay the difference today. Unused {P.name} time is credited.</span></span></button>
            <button role="radio" aria-checked={later} onClick={()=>setLater(true)} style={choice(later)}><Radio on={later}/><span><span style={{display:"block", fontSize:14.5, fontWeight:700}}>Switch on {RENEW_DATE}</span>
              <span style={{display:"block", fontSize:13, fontWeight:500, color:MUT, marginTop:2}}>Nothing to pay now. {PLAN[other].name} starts at your next renewal.</span></span></button>
          </div>
          {!later && other === "quarterly" && (
            <div style={{display:"flex", flexDirection:"column", gap:9, background:"#F7F8FA", borderRadius:14, padding:16, fontSize:14.5}}>
              {[["Unused Monthly time (Dec 13 – Jan 3)","−$13.30",1],["Quarterly plan (Dec 13 – Mar 13)","$49.00"],["Tax","$0.00",1]].map(([a,b,m])=>(
                <div key={a} style={{display:"flex", justifyContent:"space-between", gap:14, fontWeight:600, color: m ? MUT : INK}}><span>{a}</span><span style={{whiteSpace:"nowrap"}}>{b}</span></div>))}
              <div style={{display:"flex", justifyContent:"space-between", gap:14, fontWeight:800, fontSize:16, paddingTop:12, borderTop:`1px solid ${HAIR}`}}><span>Due now</span><span>$35.70</span></div>
              <div style={{display:"flex", alignItems:"center", gap:8, fontSize:13, fontWeight:600, color:MUT}}><Brand name={card.brand}/>Charged to {card.label} ending {card.last4}</div>
            </div>
          )}
          {!later && other === "monthly" && (
            <div style={{background:"#F7F8FA", borderRadius:14, padding:16, fontSize:14, fontWeight:500, color:MUT, lineHeight:1.5}}>Unused Quarterly time is credited to your next Monthly invoices. Nothing is charged today.</div>
          )}
          <div style={{display:"flex", gap:10, justifyContent:"flex-end", flexWrap:"wrap"}}>
            <button onClick={()=>setModal(null)} style={S.btn2}>Back</button>
            {later
              ? <button onClick={()=>{ setModal(null); setToast(`Switch to ${PLAN[other].name} scheduled for ${RENEW_DATE}.`); }} style={S.btn}>Schedule switch</button>
              : <button onClick={()=>{ set({plan:other, invoices: other==="quarterly" ? [["Dec 13, 2026","$35.70"], ...invoices] : invoices}); setModal(null);
                  setToast(other==="quarterly" ? `You're on Quarterly. $35.70 charged to ${card.label} ending ${card.last4}.` : "You're on Monthly. Unused time is credited."); }} style={S.btn}>
                  <Lock/>{other==="quarterly" ? "Pay $35.70" : "Switch to Monthly"}</button>}
          </div>
          <div style={{fontSize:12.5, fontWeight:500, color:MUT, textAlign:"center"}}>Amounts are worked out by Dodo Payments when you confirm.</div>
        </Modal>
      )}
      {modal === "cancel" && (
        <Modal title="Cancel your plan" sub="You can come back any time. Your profile and Apply settings stay saved." onClose={()=>setModal(null)} width={560}>
          <div role="radiogroup" aria-label="When to cancel" style={{display:"flex", flexDirection:"column", gap:8}}>
            <button role="radio" aria-checked={!cancelNow} onClick={()=>setCancelNow(false)} style={choice(!cancelNow)}><Radio on={!cancelNow}/><span><span style={{display:"block", fontSize:14.5, fontWeight:700}}>At the end of this period, {RENEW_DATE}</span>
              <span style={{display:"block", fontSize:13, fontWeight:500, color:MUT, marginTop:2}}>Keep your {P.cap-usedNow} applications until then. No more charges.</span></span></button>
            <button role="radio" aria-checked={cancelNow} onClick={()=>setCancelNow(true)} style={choice(cancelNow)}><Radio on={cancelNow}/><span><span style={{display:"block", fontSize:14.5, fontWeight:700}}>Right now</span>
              <span style={{display:"block", fontSize:13, fontWeight:500, color:MUT, marginTop:2}}>Bloom stops applying today. Unused applications are lost.</span></span></button>
          </div>
          <div><div style={{fontSize:13.5, fontWeight:700, marginBottom:9}}>Why are you leaving? <span style={{fontWeight:500, color:MUT}}>Optional</span></div>
            <div style={{display:"flex", flexWrap:"wrap", gap:8}}>
              {["I found a job","Too expensive","Not enough good matches","Applications weren't right","Taking a break","Something else"].map(r=>(
                <button key={r} aria-pressed={reason===r} onClick={()=>setReason(r)} style={{padding:"8px 14px", borderRadius:999, cursor:"pointer", fontFamily:FB, fontSize:13.5, fontWeight:700,
                  background: reason===r ? INK : "#fff", color: reason===r ? "#fff" : INK, border:`1.5px solid ${reason===r ? INK : HAIR}`}}>{r}</button>))}
            </div></div>
          <label style={{display:"flex", flexDirection:"column", gap:6}}><span style={{fontSize:13.5, fontWeight:700}}>Anything we could do better?</span>
            <textarea rows={3} placeholder="Tell us in a sentence or two" style={{padding:"11px 13px", border:`1.5px solid ${HAIR}`, borderRadius:10, fontFamily:FB, fontSize:14.5, color:INK, resize:"vertical"}}/></label>
          <div style={{display:"flex", gap:10, justifyContent:"flex-end", flexWrap:"wrap"}}>
            <button onClick={()=>setModal(null)} style={S.btn}>Keep my plan</button>
            <button onClick={()=>{ setModal(null);
                if (cancelNow) { set({plan:"free", billing:null}); setToast("Your plan is cancelled. You're on the Free plan."); }
                else { set({billing:"ending"}); setToast(`Your plan ends on ${RENEW_DATE}.`); } }}
              style={{...S.btn2, color:"#B3261E", borderColor:"#F3C6C1"}}>Cancel plan</button>
          </div>
        </Modal>
      )}
      <Toast msg={toast} onDone={()=>setToast(null)}/>
    </div>
  );
}

// ------------------------------------------------------------ phone Settings list
function SettingsPhoneList({ st = {}, onPick }) {
  const plan = st.plan || "free";
  const planLine = plan === "free" ? `${Math.min(st.freeUsed||0,5)} of 5 free applications used`
    : st.billing === "hold" ? "Payment failed · update your card"
    : st.billing === "ending" ? `${PLAN[plan].name} · ends ${RENEW_DATE}` : `${PLAN[plan].name} · renews ${plan==="quarterly" ? "Mar 13, 2027" : RENEW_DATE}`;
  const icon = { account:<g><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></g>,
    billing:<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/>,
    refer:<g><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></g>,
    about:<g><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></g> };
  const rows = [
    ["account","Account","vinodh@gmail.com · WhatsApp updates"],
    ["billing","Plan & billing",planLine, plan==="free" ? <Pill tone="grey">Free</Pill> : st.billing==="hold" ? <Pill tone="red">Action needed</Pill> : null],
    ["refer","Referrals","Get 50 bonus applications per friend"],
    ["about","About & help","Help center, contact us, legal"],
  ];
  return (
    <div style={{display:"flex", flexDirection:"column", gap:18, fontFamily:FB, color:INK}}>
      <nav aria-label="Settings sections" style={{background:"#fff", border:`1px solid ${HAIR}`, borderRadius:16, overflow:"hidden"}}>
        {rows.map(([k,t,sub,tag], i)=>(
          <button key={k} onClick={()=>onPick(k)} style={{width:"100%", display:"flex", alignItems:"center", gap:14, padding:"15px 16px", minHeight:64, boxSizing:"border-box", background:"#fff", border:"none",
            borderBottom: i<rows.length-1 ? `1px solid ${HAIR}` : "none", textAlign:"left", cursor:"pointer", fontFamily:FB, color:INK}}>
            <span style={{display:"grid", placeItems:"center", width:38, height:38, borderRadius:10, background:"#F1F5F5", flexShrink:0}}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon[k]}</svg></span>
            <span style={{flex:1, minWidth:0}}><span style={{display:"flex", alignItems:"center", gap:8, fontSize:15.5, fontWeight:700}}>{t}{tag}</span>
              <span style={{display:"block", fontSize:13.5, fontWeight:500, color:MUT, marginTop:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{sub}</span></span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={MUT} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flexShrink:0}}><path d="m9 18 6-6-6-6"/></svg>
          </button>
        ))}
      </nav>
      <div style={{textAlign:"center", fontSize:12.5, fontWeight:600, color:MUT}}>Bloom v1.0.0</div>
    </div>
  );
}

Object.assign(window, { DodoCheckout, DodoBillingPanel, SettingsPhoneList });
})();
