// Anastasias ljus — shared interactive flows
// Exposes a global Store + flow components (modals).
// All UI uses CSS variables so each direction can re-skin.

const { useState, useEffect, useMemo, useRef, useCallback, createContext, useContext } = React;
const { moods, products, workshops, scents, t } = window.AL_DATA;

// ---------- Store (lang, bag, flow router) ----------
const Store = createContext(null);
function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("al.lang") || "se");
  const [bag, setBag] = useState(() => {
    try { return JSON.parse(localStorage.getItem("al.bag") || "[]"); } catch { return []; }
  });
  const [flow, setFlow] = useState(null);   // {kind:"quiz"|"vessel"|"aura"|"workshop"|"product"|"bag", data?}
  const [toast, setToast] = useState(null);

  useEffect(() => localStorage.setItem("al.lang", lang), [lang]);
  useEffect(() => localStorage.setItem("al.bag", JSON.stringify(bag)), [bag]);

  const addToBag = useCallback((item) => {
    setBag(prev => {
      const ix = prev.findIndex(p => p.id === item.id);
      if (ix >= 0) {
        const next = prev.slice();
        next[ix] = { ...next[ix], qty: next[ix].qty + (item.qty || 1) };
        return next;
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });
    setToast({ msg: lang === "se" ? "Lagt i påsen" : "Added to bag" });
    setTimeout(() => setToast(null), 2200);
  }, [lang]);

  const updateQty = (id, qty) => setBag(prev => qty <= 0
    ? prev.filter(p => p.id !== id)
    : prev.map(p => p.id === id ? { ...p, qty } : p));

  const value = { lang, setLang, bag, addToBag, updateQty, flow, setFlow, toast, setToast };
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
const useStore = () => useContext(Store);

// ---------- Small atoms ----------
function LangSwitch({ className = "" }) {
  const { lang, setLang } = useStore();
  return (
    <div className={"lang-switch " + className} role="group" aria-label="Language">
      <button onClick={() => setLang("se")} className={lang === "se" ? "is-on" : ""}>SE</button>
      <span aria-hidden>·</span>
      <button onClick={() => setLang("en")} className={lang === "en" ? "is-on" : ""}>EN</button>
    </div>
  );
}

function BagButton({ children }) {
  const { bag, setFlow } = useStore();
  const count = bag.reduce((a, b) => a + b.qty, 0);
  return (
    <button onClick={() => setFlow({ kind:"bag" })} className="bag-btn" aria-label="Bag">
      {children || "BAG"} <span className="bag-count">({count})</span>
    </button>
  );
}

function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return <div className="al-toast">{toast.msg}</div>;
}

function ModalShell({ children, onClose, wide }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={(e) => { if (e.target.classList.contains("modal-backdrop")) onClose(); }}>
      <aside className="modal-panel" style={wide ? { width: "min(820px, 96vw)" } : null}>
        <button className="modal-close" onClick={onClose}><span>CLOSE</span><span className="x" aria-hidden /></button>
        {children}
      </aside>
    </div>
  );
}

// ---------- Flow router ----------
function FlowRouter() {
  const { flow, setFlow } = useStore();
  if (!flow) return null;
  const close = () => setFlow(null);
  switch (flow.kind) {
    case "quiz":     return <MoodQuiz onClose={close} />;
    case "vessel":   return <VesselCalc onClose={close} />;
    case "aura":     return <AuraReturn onClose={close} />;
    case "workshop": return <WorkshopBooking onClose={close} pre={flow.data} />;
    case "product":  return <ProductSheet onClose={close} product={flow.data} />;
    case "bag":      return <BagDrawer onClose={close} />;
    default: return null;
  }
}

// ---------- Mood quiz ----------
function MoodQuiz({ onClose }) {
  const { lang, setFlow } = useStore();
  const L = t[lang].qz;
  const [step, setStep] = useState(0); // 0..2 questions, 3 = result
  const [ans, setAns] = useState({ alone: null, room: null });

  // Heuristic mapping → mood
  const matched = useMemo(() => {
    if (step < 3) return null;
    const { alone, room } = ans;
    const A = ["alone","two","small","family"][alone];
    const R = ["like after rain","like a blanket","like an old memory","like a new thought"][room];
    if (A === "alone" && R === "like after rain") return "calm";
    if (A === "alone" && R === "like a blanket") return "calm";
    if (A === "alone" && R === "like an old memory") return "joy";
    if (A === "alone" && R === "like a new thought") return "inspiration";
    if (A === "two"   && R === "like after rain") return "calm";
    if (A === "two"   && R === "like a blanket") return "warmth";
    if (A === "two"   && R === "like an old memory") return "joy";
    if (A === "two"   && R === "like a new thought") return "ritual";
    if (A === "small" && R === "like a blanket") return "warmth";
    if (A === "small" && R === "like a new thought") return "inspiration";
    if (A === "small" && R === "like an old memory") return "joy";
    if (A === "small" && R === "like after rain") return "calm";
    if (A === "family"&& R === "like a blanket") return "warmth";
    if (A === "family"&& R === "like an old memory") return "joy";
    if (A === "family"&& R === "like a new thought") return "freedom";
    if (A === "family"&& R === "like after rain") return "calm";
    return "ritual";
  }, [step, ans]);

  const product = useMemo(() => products.find(p => p.mood === matched), [matched]);
  const mood = useMemo(() => moods.find(m => m.id === matched), [matched]);

  return (
    <ModalShell onClose={onClose}>
      <div className="flow">
        <header className="flow-head">
          <div className="eyebrow">{lang === "se" ? "Mästarklass i känslor" : "An exercise in feeling"}</div>
          <h2 className="flow-title">{L.title}</h2>
          <p className="flow-sub">{L.sub}</p>
        </header>

        {step < 3 && (
          <div className="flow-step-meta">
            <span>{(step + 1).toString().padStart(2, "0")} <span style={{color:"var(--ink-3)"}}>/ 03</span></span>
            <div className="wax-bar" style={{flex:1, marginLeft:16}}><i style={{width:`${((step+1)/3)*100}%`}} /></div>
          </div>
        )}

        {step === 0 && <Question label={L.q1} options={L.a_alone} value={ans.alone} onChange={(v) => { setAns(a => ({...a, alone: v})); setTimeout(() => setStep(1), 250); }} />}
        {step === 1 && <Question label={L.q3} options={L.a_room} value={ans.room} onChange={(v) => { setAns(a => ({...a, room: v})); setTimeout(() => setStep(3), 250); }} />}

        {step === 3 && product && mood && (
          <div className="quiz-result">
            <div className="qr-tone" style={{background: mood.tone}} />
            <div className="eyebrow" style={{marginBottom:8}}>{L.result}</div>
            <div className="qr-mood serif-italic">{mood[lang].name.toLowerCase()}</div>
            <h3 className="display-sc qr-product">{product[lang].name}</h3>
            <p className="qr-whisper serif-italic">"{product[`whisper_${lang}`]}"</p>
            <div className="qr-meta">
              <span>{product.ml} ml</span><span>·</span><span>{product.price} kr</span><span>·</span>
              <span>{(lang==="se"?mood.notes_se:mood.notes_en).join(" · ")}</span>
            </div>
            <div className="qr-actions">
              <button className="btn btn-primary" onClick={() => { setFlow({kind:"product", data: product}); }}>{L.showMe}</button>
              <button className="btn btn-ghost" onClick={() => { setAns({alone:null, room:null}); setStep(0); }}>{L.askMe}</button>
            </div>
          </div>
        )}

        <div className="flow-foot">
          {step > 0 && step < 3 && <button className="btn-quiet eyebrow" onClick={() => setStep(s => s - 1)}>← {t[lang].cta.back}</button>}
        </div>
      </div>
    </ModalShell>
  );
}

function Question({ label, options, value, onChange, hidden }) {
  if (hidden) return null;
  return (
    <div className="quiz-q">
      <div className="quiz-q-label serif-italic">{label}</div>
      <div className="quiz-q-list">
        {options.map((opt, i) => (
          <button key={i} className={"row-select " + (value === i ? "is-active" : "")} onClick={() => onChange(i)}>
            <span className="label">{opt}</span>
            <span className="dot" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- Vessel calculator ----------
function VesselCalc({ onClose }) {
  const { lang, addToBag, setFlow } = useStore();
  const L = t[lang].vc;
  const [ml, setMl] = useState(220);
  const [moodId, setMoodId] = useState("calm");
  const [scentId, setScentId] = useState("lavender");
  const [note, setNote] = useState("");

  // Pricing: 1.6 kr/ml + 80 kr handling, rounded to 10
  const price = Math.round((ml * 1.6 + 80) / 10) * 10;
  const burn = Math.round(ml * 0.22); // hours
  const mood = moods.find(m => m.id === moodId);
  const scent = scents.find(s => s.id === scentId);

  return (
    <ModalShell onClose={onClose} wide>
      <div className="flow">
        <header className="flow-head">
          <div className="eyebrow">{lang === "se" ? "Specialgjutning" : "Custom pour"}</div>
          <h2 className="flow-title">{L.title}</h2>
          <p className="flow-sub">{L.sub}</p>
        </header>

        <div className="vc-grid">
          <div>
            <div className="eyebrow vc-lbl">{L.q1}</div>
            <div className="vc-slider">
              <input type="range" min="80" max="600" step="10" value={ml} onChange={(e)=>setMl(+e.target.value)} />
              <div className="vc-slider-meta">
                <span className="display-sc" style={{fontSize:36}}>{ml} <small style={{fontSize:14, color:"var(--ink-2)"}}>ml</small></span>
                <span style={{color:"var(--ink-2)", fontSize:12, letterSpacing:".1em"}}>~{burn} h</span>
              </div>
            </div>

            <div className="eyebrow vc-lbl" style={{marginTop:32}}>{L.q2}</div>
            <div className="vc-chips">
              {moods.map(m => (
                <button key={m.id} className={"vc-mood " + (m.id===moodId?"is-on":"")} onClick={() => setMoodId(m.id)}>
                  <span className="vc-mood-dot" style={{background: m.tone}} />
                  <span>{m[lang].name}</span>
                </button>
              ))}
            </div>

            <div className="eyebrow vc-lbl" style={{marginTop:32}}>{L.q3}</div>
            <div className="vc-chips">
              {scents.map(s => (
                <button key={s.id} className={"vc-scent " + (s.id===scentId?"is-on":"")} onClick={()=>setScentId(s.id)}>
                  <span className="vc-mood-dot" style={{background: s.hue}} />
                  <span>{s[lang].name}</span>
                </button>
              ))}
            </div>

            <div className="field" style={{marginTop:32}}>
              <label>{L.q4}</label>
              <input value={note} maxLength={48} onChange={(e)=>setNote(e.target.value)} placeholder={L.placeholder} />
            </div>
          </div>

          <aside className="vc-summary">
            <div className="vc-vessel" style={{["--hue"]: scent.hue}}>
              <div className="vc-vessel-jar">
                <div className="vc-vessel-wax" style={{height: `${Math.min(95, 20 + (ml/600)*70)}%`}}>
                  {note && <span className="vc-vessel-note serif-italic">"{note}"</span>}
                </div>
                <span className="vc-vessel-flame" />
              </div>
            </div>
            <div className="vc-sum-row"><span className="eyebrow">{L.q2}</span><span>{mood[lang].name}</span></div>
            <div className="vc-sum-row"><span className="eyebrow">{L.q3}</span><span>{scent[lang].name}</span></div>
            <div className="vc-sum-row"><span className="eyebrow">{L.q1.split(" ")[0]}</span><span>{ml} ml</span></div>
            <div className="vc-sum-row"><span className="eyebrow">{L.burn}</span><span>~{burn} h</span></div>
            <hr className="hair-soft" />
            <div className="vc-sum-total">
              <span className="eyebrow">{L.est}</span>
              <span className="display-sc" style={{fontSize:34}}>{price} <small style={{fontSize:12, color:"var(--ink-2)"}}>kr</small></span>
            </div>
            <p className="vc-foot serif-italic">{L.reservation}</p>
            <button className="btn btn-primary" onClick={() => {
              addToBag({
                id: `custom-${Date.now()}`,
                kind: "custom",
                name: lang==="se" ? "Eget kärl · gjutning" : "Your vessel · custom pour",
                meta: `${ml} ml · ${mood[lang].name.toLowerCase()} · ${scent[lang].name.toLowerCase()}`,
                price
              });
              onClose();
            }}>{L.send}</button>
          </aside>
        </div>
      </div>
    </ModalShell>
  );
}

// ---------- AURA Return ----------
function AuraReturn({ onClose }) {
  const { lang, setFlow } = useStore();
  const L = t[lang].ar;
  const [count, setCount] = useState(1);
  const [method, setMethod] = useState(0);
  const [reward, setReward] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const bonus = count * 90; // 90 kr / vessel

  if (confirmed) {
    return (
      <ModalShell onClose={onClose}>
        <div className="flow">
          <header className="flow-head"><div className="eyebrow">AURA</div></header>
          <div className="aura-done">
            <div className="aura-circle"><span>○</span></div>
            <h2 className="display-sc" style={{fontSize:40, lineHeight:1.05, margin:"24px 0 8px"}}>{lang==="se"?"Tack — vi har dig":"Thank you — we have you"}</h2>
            <p className="serif-italic" style={{fontSize:20, color:"var(--ink-2)"}}>{L.continues}</p>
            <p style={{fontSize:13, color:"var(--ink-2)", marginTop:24, maxWidth:380, textAlign:"center"}}>
              {lang==="se"
                ? `Du får ${bonus} kr i bonus när dina kärl är hos oss. Vi mejlar dig så snart de kommit fram — och igen när det nya ljuset står på vägen tillbaka.`
                : `You'll receive ${bonus} kr in credit once the vessels reach us. We'll write when they arrive — and again when the new candle is on its way back.`}
            </p>
          </div>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell onClose={onClose}>
      <div className="flow">
        <header className="flow-head">
          <div className="eyebrow">AURA</div>
          <h2 className="flow-title">{L.title}</h2>
          <p className="flow-sub">{L.sub}</p>
        </header>

        <div className="aura-cycle">
          {t[lang].aura_steps.map((step, i) => (
            <div key={i} className="aura-step">
              <span className="aura-step-num">{i+1}</span>
              <span className="aura-step-label">{step}</span>
            </div>
          ))}
        </div>

        <div className="eyebrow vc-lbl">{L.q1}</div>
        <div className="aura-counter">
          <button onClick={() => setCount(c => Math.max(1, c-1))}>–</button>
          <span className="display-sc" style={{fontSize:54}}>{count}</span>
          <button onClick={() => setCount(c => Math.min(12, c+1))}>+</button>
        </div>

        <div className="eyebrow vc-lbl" style={{marginTop:32}}>{L.q2}</div>
        <div className="aura-options">
          {L.a_q2.map((o, i) => (
            <button key={i} className={"row-select " + (method===i?"is-active":"")} onClick={()=>setMethod(i)}>
              <span className="label">{o}</span><span className="dot" />
            </button>
          ))}
        </div>

        <div className="eyebrow vc-lbl" style={{marginTop:32}}>{L.q3}</div>
        <div className="aura-options">
          {L.a_q3.map((o, i) => (
            <button key={i} className={"row-select " + (reward===i?"is-active":"")} onClick={()=>setReward(i)}>
              <span className="label">{o}</span><span className="dot" />
            </button>
          ))}
        </div>

        <div className="aura-total">
          <span className="eyebrow">{L.bonus}</span>
          <span className="display-sc" style={{fontSize:32}}>{bonus} <small style={{fontSize:12, color:"var(--ink-2)"}}>kr</small></span>
        </div>

        <button className="btn btn-primary" style={{marginTop:24, alignSelf:"flex-start"}} onClick={()=>setConfirmed(true)}>{L.confirm}</button>
      </div>
    </ModalShell>
  );
}

// ---------- Workshop booking ----------
function WorkshopBooking({ onClose, pre }) {
  const { lang, addToBag } = useStore();
  const [step, setStep] = useState(0); // 0 = list, 1 = details, 2 = confirm
  const [picked, setPicked] = useState(pre || null);
  const [people, setPeople] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // jump to step 1 if pre provided
  useEffect(() => { if (pre) setStep(1); }, [pre]);

  return (
    <ModalShell onClose={onClose}>
      <div className="flow">
        <header className="flow-head">
          <div className="eyebrow">{lang==="se"?"Mästarklass":"Workshop"}</div>
          <h2 className="flow-title">{lang==="se"?"Boka en plats":"Reserve a place"}</h2>
          <p className="flow-sub">{lang==="se"?"En kväll. En doft. Tid att vara närvarande.":"An evening. A scent. Time to be present."}</p>
        </header>

        {step === 0 && (
          <div className="ws-list">
            {workshops.map(w => (
              <button key={w.id} className="ws-card" onClick={() => { setPicked(w); setStep(1); }}>
                <div className="ws-card-date eyebrow">{w[lang==="se"?"date_se":"date_en"]}</div>
                <div>
                  <h3 className="ws-card-name display-sc">{w[lang].name}</h3>
                  <p className="ws-card-lead serif-italic">{w[lang].lead}</p>
                </div>
                <div className="ws-card-meta">
                  <span>{w[lang].who}</span>
                  <span className="display-sc" style={{fontSize:22}}>{w.price} kr</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 1 && picked && (
          <div className="ws-detail">
            <div className="ws-detail-head">
              <div className="eyebrow">{picked[lang==="se"?"date_se":"date_en"]}</div>
              <h3 className="display-sc" style={{fontSize:36, margin:"8px 0 4px"}}>{picked[lang].name}</h3>
              <p className="serif-italic" style={{fontSize:20, color:"var(--ink-2)"}}>{picked[lang].lead}</p>
              <p style={{fontSize:13, color:"var(--ink-2)"}}>{picked[lang].who} · {picked.seats_left ? `${picked.seats_left} ${lang==="se"?"platser kvar":"places left"}` : (lang==="se"?"privat":"private")}</p>
            </div>

            {picked.id !== "private" && (
              <div className="eyebrow vc-lbl" style={{marginTop:16}}>{lang==="se"?"Antal":"Number of people"}</div>
            )}
            {picked.id !== "private" && (
              <div className="aura-counter" style={{marginBottom:16}}>
                <button onClick={() => setPeople(c => Math.max(1, c-1))}>–</button>
                <span className="display-sc" style={{fontSize:48}}>{people}</span>
                <button onClick={() => setPeople(c => Math.min(8, c+1))}>+</button>
              </div>
            )}

            <div className="field" style={{marginTop:8}}>
              <label>{lang==="se"?"Namn":"Name"}</label>
              <input value={name} onChange={e=>setName(e.target.value)} />
            </div>
            <div className="field" style={{marginTop:12}}>
              <label>{lang==="se"?"E-post":"Email"}</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>

            <div className="ws-total">
              <span className="eyebrow">{lang==="se"?"Summa":"Total"}</span>
              <span className="display-sc" style={{fontSize:32}}>{picked.price * people} <small style={{fontSize:12, color:"var(--ink-2)"}}>kr</small></span>
            </div>

            <div className="row gap-3" style={{marginTop:16}}>
              {!pre && <button className="btn btn-ghost" onClick={()=>setStep(0)}>← {t[lang].cta.back}</button>}
              <button className="btn btn-primary" onClick={() => {
                addToBag({
                  id: `ws-${picked.id}-${Date.now()}`,
                  kind: "workshop",
                  name: picked[lang].name,
                  meta: `${picked[lang==="se"?"date_se":"date_en"]} · ${people} ${lang==="se"?"plats":"place"}${people>1?(lang==="se"?"er":"s"):""}`,
                  price: picked.price * people
                });
                setStep(2);
              }}>{lang==="se"?"Reservera":"Reserve"}</button>
            </div>
          </div>
        )}

        {step === 2 && picked && (
          <div className="aura-done">
            <div className="aura-circle"><span>✦</span></div>
            <h2 className="display-sc" style={{fontSize:38, lineHeight:1.05, margin:"24px 0 8px"}}>{lang==="se"?"Vi håller platsen åt dig":"We're holding your place"}</h2>
            <p className="serif-italic" style={{fontSize:20, color:"var(--ink-2)"}}>{lang==="se"?"En bekräftelse väntar i din inkorg.":"A confirmation is waiting in your inbox."}</p>
            <p style={{fontSize:13, color:"var(--ink-2)", marginTop:24}}>
              {picked[lang].name} · {picked[lang==="se"?"date_se":"date_en"]}
            </p>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

// ---------- Product sheet ----------
function ProductSheet({ onClose, product }) {
  const { lang, addToBag } = useStore();
  const mood = moods.find(m => m.id === product.mood);

  return (
    <ModalShell onClose={onClose} wide>
      <div className="flow ps">
        <header className="flow-head">
          <div className="eyebrow">{lang==="se"?"Recept för en känsla":"A prescription for a feeling"}</div>
        </header>

        <div className="ps-grid">
          <div className="ps-img" style={{background:`linear-gradient(180deg, ${mood.tone} 0%, var(--bg-warm) 100%)`}}>
            <img src="assets/candle-cream.jpeg" alt="" />
          </div>
          <div className="ps-body">
            <div className="serif-italic ps-whisper">"{product[`whisper_${lang}`]}"</div>
            <h2 className="display-sc ps-name">{product[lang].name}</h2>
            <div className="eyebrow" style={{color:"var(--ink-2)"}}>{product[lang].tag}</div>

            <section className="ps-sec">
              <div className="eyebrow">{lang==="se"?"Känsla":"Feeling"}</div>
              <p className="serif-italic" style={{fontSize:22, lineHeight:1.35, margin:"8px 0 0"}}>{mood[lang].whisper}</p>
            </section>

            <section className="ps-sec">
              <div className="eyebrow">{lang==="se"?"Doften":"Scent"}</div>
              <p style={{margin:"8px 0 0"}}>{(lang==="se"?mood.notes_se:mood.notes_en).join(" · ")}</p>
            </section>

            <section className="ps-sec">
              <div className="eyebrow">{lang==="se"?"Detaljer":"Details"}</div>
              <dl className="ps-dl">
                <div><dt>{lang==="se"?"Volym":"Volume"}</dt><dd>{product.ml} ml</dd></div>
                <div><dt>{lang==="se"?"Brinntid":"Burn time"}</dt><dd>~{Math.round(product.ml*0.22)} {lang==="se"?"timmar":"hours"}</dd></div>
                <div><dt>{lang==="se"?"Vax":"Wax"}</dt><dd>{lang==="se"?"raps & sojavax":"rapeseed & soy wax"}</dd></div>
                <div><dt>{lang==="se"?"Veke":"Wick"}</dt><dd>{lang==="se"?"obleached bomull":"unbleached cotton"}</dd></div>
                <div><dt>{lang==="se"?"Gjutet i":"Poured in"}</dt><dd>Stockholm</dd></div>
              </dl>
            </section>

            <section className="ps-sec">
              <div className="eyebrow">{lang==="se"?"Ritual":"Ritual"}</div>
              <p className="serif-italic" style={{margin:"8px 0 0"}}>{lang==="se"?mood.ritual_se:mood.ritual_en}</p>
            </section>

            <div className="ps-buy">
              <span className="display-sc" style={{fontSize:34}}>{product.price} <small style={{fontSize:12, color:"var(--ink-2)"}}>kr</small></span>
              <button className="btn btn-primary" onClick={() => { addToBag({ id: product.id, kind:"product", name: product[lang].name, meta: `${product.ml} ml · ${mood[lang].name.toLowerCase()}`, price: product.price }); }}>{t[lang].cta.addCart}</button>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

// ---------- Bag drawer ----------
function BagDrawer({ onClose }) {
  const { lang, bag, updateQty, setFlow } = useStore();
  const total = bag.reduce((a,b) => a + b.price * b.qty, 0);
  const L = t[lang].bag;
  const [note, setNote] = useState("");

  return (
    <ModalShell onClose={onClose}>
      <div className="flow">
        <header className="flow-head">
          <div className="eyebrow">{lang==="se"?"Påsen":"Your bag"}</div>
          <p className="serif-italic" style={{fontSize:18, color:"var(--ink-2)"}}>{L.note}</p>
        </header>

        {bag.length === 0 ? (
          <div className="bag-empty">
            <p className="serif-italic" style={{fontSize:26, color:"var(--ink-2)"}}>{L.empty}</p>
            <button className="btn btn-ghost" style={{marginTop:24}} onClick={() => setFlow({kind:"quiz"})}>{t[lang].cta.findScent}</button>
          </div>
        ) : (
          <>
            <ul className="bag-list">
              {bag.map(item => (
                <li key={item.id} className="bag-item">
                  <div>
                    <div className="display-sc bag-name">{item.name}</div>
                    {item.meta && <div className="serif-italic bag-meta">{item.meta}</div>}
                    <div className="bag-qty">
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>–</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="bag-price">{item.price * item.qty} kr</div>
                </li>
              ))}
            </ul>
            <div className="field" style={{margin:"20px 0"}}>
              <label>{L.noteLabel}</label>
              <textarea rows={2} value={note} onChange={e=>setNote(e.target.value)} placeholder={lang==="se"?"En liten hälsning…":"A small note…"} />
            </div>
            <div className="bag-foot">
              <div className="bag-total"><span className="eyebrow">{L.total}</span><span className="display-sc" style={{fontSize:32}}>{total} <small style={{fontSize:12, color:"var(--ink-2)"}}>kr</small></span></div>
              <button className="btn btn-primary">{t[lang].cta.checkout}</button>
            </div>
          </>
        )}
      </div>
    </ModalShell>
  );
}

// Export to window so other JSX scripts can use them
Object.assign(window, {
  StoreProvider, useStore, LangSwitch, BagButton, FlowRouter, Toast,
  MoodQuiz, VesselCalc, AuraReturn, WorkshopBooking, ProductSheet, BagDrawer
});
