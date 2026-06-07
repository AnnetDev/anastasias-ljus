// Anastasias ljus — V2 BOLD Homepage
// Apothecary of emotions + art space. Selling, holding, attracting.

const { useState: v2uS, useEffect: v2uE, useMemo: v2uM, useRef: v2uR } = React;
const v2T = window.AL_DATA.t;

// Override mood color tones with bolder accents
const V2_MOOD_TONES = {
  calm:        "var(--sage-bold)",
  warmth:      "var(--blush-bold)",
  joy:         "var(--dusty-rose)",
  inspiration: "var(--plum)",
  freedom:     "var(--sky-bold)",
  ritual:      "var(--mustard)",
};
const V2_MOOD_TAG = {
  se: { calm:"vila", warmth:"omfamning", joy:"glädje", inspiration:"fokus", freedom:"frihet", ritual:"ritual" },
  en: { calm:"rest", warmth:"comfort",  joy:"joy",    inspiration:"focus", freedom:"freedom", ritual:"ritual" },
};

function V2Page() {
  return (
    <div className="v2">
      <V2Bar />
      <V2Nav />
      <V2Hero />
      <V2Pillars />
      <V2Apotek />
      <V2Moods />
      <V2Feature />
      <V2Aura />
      <V2Workshops />
      <V2Quiz />
      <V2Vessel />
      <V2Reviews />
      <V2Journal />
      <V2Newsletter />
      <V2Footer />
    </div>
  );
}

// ---------- Announcement bar ----------
function V2Bar() {
  const { lang } = window.useStore();
  const items_se = [
    "Fri frakt över 500 kr",
    "Nya platser till Doftverkstaden 7 juni",
    "AURA · lämna in ditt kärl och få 90 kr i bonus",
    "Gjutet för hand i Stockholm",
    "Privat sällskap? Boka en kväll hos oss",
  ];
  const items_en = [
    "Free shipping over 500 kr",
    "New seats for Scent Atelier on 7 June",
    "AURA · return your vessel and get 90 kr credit",
    "Poured by hand in Stockholm",
    "Private gathering? Book an evening with us",
  ];
  const items = (lang === "se" ? items_se : items_en);
  const repeated = [...items, ...items, ...items];
  return (
    <div className="v2-bar">
      <div className="v2-bar-track">
        {repeated.map((it, i) => (
          <span key={i} className="v2-bar-item"><span className="pip">✦</span>{it}</span>
        ))}
      </div>
    </div>
  );
}

// ---------- Nav ----------
function V2Nav() {
  const { lang, setLang, bag, setFlow } = window.useStore();
  const L = v2T[lang];
  const count = bag.reduce((a, b) => a + b.qty, 0);
  return (
    <nav className="v2-nav">
      <div className="v2-nav-inner">
        <div className="v2-nav-left">
          <a href="#moods">{lang==="se"?"Doftar":"Scents"}</a>
          <a href="#aura">AURA</a>
          <a href="#workshops">{L.nav.workshops}</a>
          <a href="#vessel">{L.nav.vessel}</a>
        </div>
        <a className="v2-nav-brand" href="#">
          ANASTASIAS LJUS
          <small>~ apotek för känslor ~</small>
        </a>
        <div className="v2-nav-right">
          <div className="v2-lang">
            <button onClick={() => setLang("se")} className={lang==="se"?"is-on":""}>SE</button>
            <span>·</span>
            <button onClick={() => setLang("en")} className={lang==="en"?"is-on":""}>EN</button>
          </div>
          <button className="v2-bag" onClick={() => setFlow({kind:"bag"})}>
            {lang==="se"?"PÅSE":"BAG"} <span>({count})</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

// ---------- HERO ----------
function V2Hero() {
  const { lang, setFlow } = window.useStore();
  const { moods, products } = window.AL_DATA;
  const L = v2T[lang];

  return (
    <section className="v2-hero">
      <div className="v2-hero-inner">
        <div>
          <div className="v2-hero-brand-mark">
            <span className="line" />
            ANASTASIAS LJUS
          </div>
          <h1 className="v2-hero-h">
            {lang === "se" ? (
              <><span>Apotek</span><span className="soft">för</span><span>känslor.</span></>
            ) : (
              <><span>An apothecary</span><span className="soft">of</span><span>feelings.</span></>
            )}
          </h1>
          <p className="v2-hero-tagline">
            {lang === "se" ? (
              <>Mer än ljus. <em>En känsla att ta med hem.</em></>
            ) : (
              <>More than candles. <em>A feeling to take home.</em></>
            )}
          </p>
          <p className="v2-hero-body">
            {lang === "se" ? (
              <>Upptäck dofter som berättar historier, kreativa workshops som inspirerar och <strong>AURA</strong> – vårt sätt att låta ljuset leva vidare.</>
            ) : (
              <>Discover scents that tell stories, creative workshops that inspire, and <strong>AURA</strong> — our way of letting the light live on.</>
            )}
          </p>
          <div className="v2-hero-actions">
            <button className="v2-btn v2-btn-primary" onClick={() => setFlow({kind:"quiz"})}>
              {L.cta.findScent} <span className="arrow">→</span>
            </button>
            <a className="v2-btn v2-btn-ghost" href="#moods">{lang==="se"?"Se alla dofter":"See all scents"}</a>
          </div>
        </div>

        <div className="v2-hero-visual">
          <img src="assets/candle-cream.jpeg" alt="" />
          <div className="v2-hero-visual-badge">
            <span style={{fontSize:10, letterSpacing:".18em", color:"var(--terra)", textTransform:"uppercase", fontWeight:600}}>
              {lang==="se"?"MÅNADENS RECEPT":"THIS MONTH"}
            </span>
            <strong>Novemberljus</strong>
            <span style={{color:"var(--ink-2)", fontSize:12, fontStyle:"italic", fontFamily:"var(--f-script)"}}>
              "{lang==="se"?"som filten i fönstret":"like the blanket by the window"}"
            </span>
            <span className="price">480 kr · 220 ml</span>
          </div>
        </div>
      </div>

      <div className="v2-hero-chips">
        <div className="v2-hero-chips-label">
          {lang==="se" ? <>I kväll vill jag känna mig<em>…</em></> : <>Tonight I want to feel<em>…</em></>}
        </div>
        <div className="v2-hero-chip-row">
          {moods.map(m => {
            const p = products.find(x => x.mood === m.id);
            return (
              <button key={m.id} className="v2-chip" onClick={() => p && setFlow({kind:"product", data: p})}>
                <span className="pip" style={{background: V2_MOOD_TONES[m.id]}} />
                {V2_MOOD_TAG[lang][m.id]}
              </button>
            );
          })}
        </div>
        <button className="v2-hero-chips-cta" onClick={() => setFlow({kind:"quiz"})}>
          {lang==="se"?"vet inte än":"not sure yet"} →
        </button>
      </div>
    </section>
  );
}

// ---------- 4 PILLARS ----------
function V2Pillars() {
  const { lang, setFlow } = window.useStore();
  const items = lang === "se" ? [
    { c:"var(--terra)",   h:"Doftar efter känsla",        p:"Sex recept för sex stämningar.",         cta:"Hitta din doft", icon:"⌬", action:() => document.getElementById("moods")?.scrollIntoView({behavior:"smooth"}), n:"01" },
    { c:"var(--moss)",    h:"Mästarklasser & event",      p:"Gjut, blanda, andas. Tillsammans.",      cta:"Boka plats",     icon:"❋", action:() => document.getElementById("workshops")?.scrollIntoView({behavior:"smooth"}), n:"02" },
    { c:"var(--mustard)", h:"AURA · returnera & återgjut", p:"Tomma kärl är inte slut, bara mellanrum.", cta:"Så fungerar det", icon:"◯", action:() => document.getElementById("aura")?.scrollIntoView({behavior:"smooth"}), n:"03" },
    { c:"var(--plum)",    h:"Ditt kärl, din berättelse",  p:"Skicka in ett kärl du redan älskar.",    cta:"Räkna ut pris",  icon:"✦", action:() => setFlow({kind:"vessel"}), n:"04" },
  ] : [
    { c:"var(--terra)",   h:"Scents by feeling",      p:"Six prescriptions for six moods.",        cta:"Find your scent", icon:"⌬", action:() => document.getElementById("moods")?.scrollIntoView({behavior:"smooth"}), n:"01" },
    { c:"var(--moss)",    h:"Workshops & events",     p:"Pour, blend, breathe. Together.",          cta:"Reserve a place", icon:"❋", action:() => document.getElementById("workshops")?.scrollIntoView({behavior:"smooth"}), n:"02" },
    { c:"var(--mustard)", h:"AURA · return & refill", p:"Empty vessels aren't endings, only intervals.", cta:"How it works", icon:"◯", action:() => document.getElementById("aura")?.scrollIntoView({behavior:"smooth"}), n:"03" },
    { c:"var(--plum)",    h:"Your vessel, your story",p:"Send in a vessel you already love.",       cta:"Estimate cost",   icon:"✦", action:() => setFlow({kind:"vessel"}), n:"04" },
  ];
  return (
    <section className="v2-pillars">
      {items.map((p, i) => (
        <button key={i} className="v2-pillar" style={{["--c"]: p.c}} onClick={p.action}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
            <span className="v2-pillar-icon">{p.icon}</span>
            <span className="v2-pillar-num">No. {p.n}</span>
          </div>
          <h3>{p.h}</h3>
          <p>{p.p}</p>
          <div className="v2-pillar-foot">
            <span>{p.cta}</span>
            <span>→</span>
          </div>
        </button>
      ))}
    </section>
  );
}

// ---------- APOTEK ----------
function V2Apotek() {
  const { lang } = window.useStore();
  return (
    <section className="v2-apotek" id="apotek">
      <div className="v2-apotek-grid">
        <div>
          <div className="v2-apotek-eyebrow">{lang==="se"?"Filosofin":"Our philosophy"}</div>
          <h2 className="v2-apotek-h" dangerouslySetInnerHTML={{__html:
            lang==="se"
              ? `Apotek <span class="it">för</span> känslor.`
              : `An apothecary <span class="it">of</span> feelings.`
          }} />
        </div>
        <div className="v2-apotek-prose">
          <p>{lang==="se"
            ? "Här hittar du inte ett ljus — du hittar ett ögonblick. Varje doft är skriven som ett recept för en känsla: lugnet före natten, värmen i fönstret, det första du gör innan dagen får börja."
            : "Here you don't find a candle — you find a moment. Each scent is written as a prescription for a feeling: the hush before night, the warmth in the window, the first thing you do before the day is allowed to begin."}</p>
          <p>{lang==="se"
            ? "Vi är också ett rum att vistas i. Mästarklasser där du själv gjuter, kvällar för små sällskap, AURA-cirkeln där berättelsen om ditt ljus fortsätter. Konst och hantverk — i samma kärl."
            : "We are also a room to spend time in. Workshops where you pour yourself, evenings for small gatherings, the AURA circle where the story of your light continues. Art and craft — in the same vessel."}</p>

          <div className="stat-row">
            <div>
              <div className="stat-num">06</div>
              <div className="stat-label">{lang==="se"?"Dofter på recept":"Scent prescriptions"}</div>
            </div>
            <div>
              <div className="stat-num">04</div>
              <div className="stat-label">{lang==="se"?"Mästarklasser":"Workshop formats"}</div>
            </div>
            <div>
              <div className="stat-num">∞</div>
              <div className="stat-label">{lang==="se"?"AURA-cirklar":"AURA cycles"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- MOODS ----------
function V2Moods() {
  const { lang, setFlow } = window.useStore();
  const { moods, products } = window.AL_DATA;
  return (
    <section className="v2-moods-wrap" id="moods">
      <header className="v2-sec-head">
        <div>
          <div className="v2-sec-eyebrow">{lang==="se"?"Kollektioner":"Collections"}</div>
          <h2 className="v2-sec-title" dangerouslySetInnerHTML={{__html:
            lang==="se"
              ? `Sex <span class="it">känslor.</span><br/>Sex recept.`
              : `Six <span class="it">feelings.</span><br/>Six recipes.`
          }} />
        </div>
        <p className="v2-sec-sub">{v2T[lang].collections_sub}</p>
      </header>

      <div className="v2-moods">
        {moods.map((m, i) => {
          const p = products.find(x => x.mood === m.id);
          return (
            <button key={m.id} className="v2-mood-card" style={{["--c"]: V2_MOOD_TONES[m.id]}} onClick={() => p && setFlow({kind:"product", data: p})}>
              <div className="v2-mood-card-head">
                <span className="v2-mood-num">No. {String(i+1).padStart(2,"0")} / 06</span>
                <span className="v2-mood-tag">{V2_MOOD_TAG[lang][m.id]}</span>
              </div>
              <h3 className="v2-mood-name">{m[lang].name}</h3>
              <p className="v2-mood-whisper">"{m[lang].whisper}"</p>
              <div className="v2-mood-notes">{(lang==="se"?m.notes_se:m.notes_en).join(" · ")}</div>
              <div className="v2-mood-foot">
                <div>
                  <div className="v2-mood-product">{p?.[lang].name}</div>
                  <div className="v2-mood-price">{p?.price} kr · {p?.ml} ml</div>
                </div>
                <span className="v2-mood-arrow">{lang==="se"?"Öppna":"Open"} →</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// ---------- FEATURE ----------
function V2Feature() {
  const { lang, setFlow, addToBag } = window.useStore();
  const { products, moods } = window.AL_DATA;
  const product = products.find(p => p.id === "novemberljus");
  const mood = moods.find(m => m.id === product.mood);
  return (
    <section className="v2-feature">
      <div className="v2-feature-card">
        <div className="v2-feature-img">
          <img src="assets/candle-cream.jpeg" alt="" />
          <span className="v2-feature-badge">★ {lang==="se"?"BÄSTSÄLJARE":"BESTSELLER"}</span>
        </div>
        <div className="v2-feature-body">
          <div className="v2-feature-eyebrow">{lang==="se"?"Månadens recept · november":"This month · November"}</div>
          <h3 className="v2-feature-name">{product[lang].name}</h3>
          <p className="v2-feature-whisper">"{product[`whisper_${lang}`]}"</p>
          <div className="v2-feature-meta">
            <span>{product.ml} ml</span>
            <span>~{Math.round(product.ml*0.22)} {lang==="se"?"timmar":"hours"}</span>
            <span>{(lang==="se"?mood.notes_se:mood.notes_en).join(" · ")}</span>
          </div>
          <p className="v2-feature-prose">
            {lang==="se"?mood.ritual_se:mood.ritual_en}
          </p>
          <div className="v2-feature-buy">
            <span className="price">{product.price} <small>kr</small></span>
            <button className="v2-btn v2-btn-primary" onClick={() => addToBag({id:product.id, kind:"product", name:product[lang].name, meta:`${product.ml} ml · ${mood[lang].name.toLowerCase()}`, price:product.price})}>
              {v2T[lang].cta.addCart} <span className="arrow">→</span>
            </button>
            <button className="v2-btn v2-btn-ghost" onClick={() => setFlow({kind:"product", data: product})}>
              {lang==="se"?"Läs mer":"Read more"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- AURA — A · U · R · A ----------
function V2Aura() {
  const { lang, setFlow } = window.useStore();
  const letters = lang === "se" ? [
    { l:"A", w:"Allow",   d:"Tillåt dig att stanna upp. Tänd, andas, var. Ett ljus är inte slut — det är början." },
    { l:"U", w:"Uncover", d:"Öppna ditt tomma kärl. Det bär de kvällar du redan har levt." },
    { l:"R", w:"Return",  d:"Skicka tillbaka till oss — eller lämna i butiken. Vi väntar." },
    { l:"A", w:"Align",   d:"Vi rengör, gjuter om, ger nytt namn. Du får 90 kr bonus — och en ny doft som passar nu." },
  ] : [
    { l:"A", w:"Allow",   d:"Allow yourself to pause. Light, breathe, be. A candle is not an ending — it is a beginning." },
    { l:"U", w:"Uncover", d:"Open your empty vessel. It carries the evenings you've already lived." },
    { l:"R", w:"Return",  d:"Send it back to us — or drop it off in the studio. We are waiting." },
    { l:"A", w:"Align",   d:"We clean, pour again, name it anew. You receive 90 kr credit — and a fresh scent for now." },
  ];
  return (
    <section className="v2-aura" id="aura">
      <div className="v2-aura-inner">
        <header className="v2-aura-head">
          <div>
            <div className="v2-aura-eyebrow">~ AURA · {lang==="se"?"Ljusets cirkel":"The circle of light"} ~</div>
            <h2 className="v2-aura-h" dangerouslySetInnerHTML={{__html:
              lang==="se"
                ? `Tomma kärl är inte<br/><span class="it">slut</span> — bara mellanrum.`
                : `Empty vessels aren't<br/><span class="it">endings</span> — only intervals.`
            }} />
          </div>
          <p className="v2-aura-sub">{lang==="se"
            ? "Lämna tillbaka. Vi rengör, fyller på och ger ett nytt namn. Berättelsen om ditt ljus fortsätter — och du får bonus till nästa."
            : "Return it. We clean, refill, and give it a new name. The story of your light continues — and you receive credit toward the next."}</p>
        </header>

        <div className="v2-aura-letters">
          {letters.map((it, i) => (
            <div key={i} className="v2-aura-letter">
              <span className="v2-aura-letter-num">step {i+1} / 4</span>
              <div className="v2-aura-letter-big">{it.l}</div>
              <h3 className="v2-aura-letter-word">{it.w}.</h3>
              <p className="v2-aura-letter-desc">{it.d}</p>
            </div>
          ))}
        </div>

        <div className="v2-aura-foot">
          <div className="v2-aura-foot-text">
            <strong>90 kr</strong>
            <span>{lang==="se"?"bonus per kärl du återlämnar":"credit per vessel you return"}</span>
            <strong>+ 20%</strong>
            <span>{lang==="se"?"rabatt på din nästa mästarklass":"off your next workshop"}</span>
          </div>
          <button className="v2-btn v2-btn-primary" onClick={() => setFlow({kind:"aura"})}>
            {v2T[lang].cta.returnVessel} <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

// ---------- Workshops ----------
function V2Workshops() {
  const { lang, setFlow } = window.useStore();
  const { workshops } = window.AL_DATA;
  const L = v2T[lang];
  const palette = [
    { c1:"var(--terra-2)", c2:"var(--terra)" },
    { c1:"var(--sage-bold)", c2:"var(--moss-2)" },
    { c1:"var(--plum)", c2:"var(--dusty-rose)" },
    { c1:"var(--mustard)", c2:"var(--terra)" },
  ];
  const placeholders = lang === "se"
    ? ["doftverkstad · hands & wax", "familjekväll · barn & vuxna", "privat sällskap · litet rum", "skapande kväll · te & doft"]
    : ["scent atelier · hands & wax", "family · children & adults", "private gathering · small room", "creative evening · tea & scent"];
  return (
    <section className="v2-ws-wrap" id="workshops">
      <header className="v2-sec-head">
        <div>
          <div className="v2-sec-eyebrow">{lang==="se"?"Kalender":"Calendar"}</div>
          <h2 className="v2-sec-title" dangerouslySetInnerHTML={{__html:
            lang==="se"
              ? `Mästarklasser, <span class="it">inte lektioner.</span>`
              : `Workshops, <span class="it">not classes.</span>`
          }} />
        </div>
        <p className="v2-sec-sub">{L.workshops_sub}</p>
      </header>

      <div className="v2-ws">
        {workshops.map((w, i) => (
          <button key={w.id} className="v2-ws-card" onClick={() => setFlow({kind:"workshop", data: w})}>
            <div className="v2-ws-img" style={{["--c1"]: palette[i].c1, ["--c2"]: palette[i].c2}}>
              <span className="placeholder">{placeholders[i]}</span>
            </div>
            <div className="v2-ws-body">
              <span className="v2-ws-date">{w[lang==="se"?"date_se":"date_en"]}</span>
              <h3 className="v2-ws-name">{w[lang].name}</h3>
              <p className="v2-ws-lead">"{w[lang].lead}"</p>
              <div style={{fontSize:11, color:"var(--ink-2)", letterSpacing:".08em"}}>
                {w[lang].who}{w.seats_left ? ` · ${w.seats_left} ${lang==="se"?"kvar":"left"}` : ""}
              </div>
              <div className="v2-ws-foot">
                <span className="v2-ws-price">{w.price} kr</span>
                <span className="v2-ws-cta">{lang==="se"?"Boka":"Reserve"} →</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

// ---------- QUIZ INVITE ----------
function V2Quiz() {
  const { lang, setFlow } = window.useStore();
  const L = v2T[lang];
  return (
    <section className="v2-quiz">
      <div className="v2-quiz-inner">
        <div>
          <div className="v2-quiz-eyebrow">~ {lang==="se"?"Mästarklass i känslor":"An exercise in feeling"} ~</div>
          <h2 dangerouslySetInnerHTML={{__html:
            lang==="se"
              ? `Vet inte än <span class="it">hur</span> du vill känna?`
              : `Not sure <span class="it">how</span> you want to feel?`
          }} />
          <p>{lang==="se"
            ? "Ta tre långsamma frågor. Vi viskar tillbaka en doft, en ritual och en kväll som passar i kväll."
            : "Take three slow questions. We whisper back a scent, a ritual and an evening that fits tonight."}</p>
        </div>
        <div className="v2-quiz-actions" style={{flexDirection:"column", alignItems:"flex-start", gap:14}}>
          <button className="v2-btn v2-btn-cream" onClick={() => setFlow({kind:"quiz"})}>
            {L.cta.findScent} <span className="arrow">→</span>
          </button>
          <div className="v2-quiz-steps">"3 {lang==="se"?"frågor":"questions"} · ~60 {lang==="se"?"sekunder":"seconds"}"</div>
        </div>
      </div>
    </section>
  );
}

// ---------- Vessel preview ----------
function V2Vessel() {
  const { lang, setFlow } = window.useStore();
  const L = v2T[lang];
  const steps = lang === "se" ? [
    { h:"Du skickar in ett kärl", l:"Eller välj ett av våra. Vi hör av oss inom 24 h." },
    { h:"Vi väljer doft tillsammans", l:"Volym, känsla, ritual — vi pratar igenom det." },
    { h:"Vi gjuter och skickar tillbaka", l:"Med ditt namn på etiketten. Cirka två veckor." },
  ] : [
    { h:"You send in a vessel", l:"Or pick one of ours. We reply within 24 h." },
    { h:"We choose a scent together", l:"Volume, feeling, ritual — we talk it through." },
    { h:"We pour and send it back", l:"With your name on the label. Around two weeks." },
  ];
  return (
    <section className="v2-vessel" id="vessel">
      <div className="v2-vessel-inner">
        <div>
          <div className="v2-sec-eyebrow">{lang==="se"?"Specialgjutning":"Custom pour"}</div>
          <h2 dangerouslySetInnerHTML={{__html:
            lang==="se" ? `Ditt kärl,<br/><span class="it">din berättelse.</span>` : `Your vessel,<br/><span class="it">your story.</span>`
          }} />
          <p>{L.vessel_sub}</p>
          <div className="v2-vessel-steps">
            {steps.map((s, i) => (
              <div key={i} className="v2-vessel-step">
                <span className="v2-vessel-step-num">{i+1}</span>
                <div>
                  <strong>{s.h}</strong>
                  <p className="lead">{s.l}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{display:"flex", gap:14, flexWrap:"wrap", marginTop:8}}>
            <button className="v2-btn v2-btn-primary" onClick={() => setFlow({kind:"vessel"})}>
              {lang==="se"?"Räkna ut pris":"Estimate cost"} <span className="arrow">→</span>
            </button>
            <a className="v2-btn v2-btn-ghost" href="mailto:hej@anastasiasljus.se">{lang==="se"?"Ställ en fråga":"Ask us"}</a>
          </div>
        </div>
        <div className="v2-vessel-visual">
          <div className="v2-vessel-jar">
            <span className="v2-vessel-tag">"{lang==="se"?"till mig själv":"to myself"}"</span>
            <div className="v2-vessel-wax" />
            <div className="v2-vessel-flame" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Reviews ----------
function V2Reviews() {
  const { lang } = window.useStore();
  const reviews = lang === "se" ? [
    { t:"Det är inte ett ljus — det är hur jag stänger dagen. Novemberljus brinner bredvid mig varje kväll.", n:"Klara", tag:"Stockholm · Novemberljus" },
    { t:"AURA-cirkeln är magisk. Jag skickade tillbaka mitt kärl och fick en ny doft som passade just nu i livet.", n:"Sara", tag:"Göteborg · AURA" },
    { t:"Doftverkstaden var min födelsedagspresent till mig själv. Jag tog hem ett ljus och en kväll.", n:"Emma", tag:"Stockholm · Mästarklass" },
  ] : [
    { t:"It is not a candle — it is how I close the day. November Light burns next to me every evening.", n:"Klara", tag:"Stockholm · November Light" },
    { t:"The AURA circle is magical. I sent back my vessel and received a new scent that fit exactly where I was in life.", n:"Sara", tag:"Gothenburg · AURA" },
    { t:"The Scent Atelier was a birthday gift to myself. I took home a candle and a slow evening.", n:"Emma", tag:"Stockholm · Workshop" },
  ];
  return (
    <section className="v2-reviews">
      <div className="v2-reviews-inner">
        <header className="v2-reviews-head">
          <div>
            <div className="v2-sec-eyebrow">{lang==="se"?"Berättelser":"Voices"}</div>
            <h2 className="v2-sec-title" dangerouslySetInnerHTML={{__html:
              lang==="se" ? `Det <span class="it">de</span> säger.` : `What <span class="it">they</span> say.`
            }} />
          </div>
          <p className="v2-sec-sub">{lang==="se"?"Brev, hälsningar och små berättelser från dem som tänder hos oss.":"Letters, notes and small stories from those who light with us."}</p>
        </header>
        <div className="v2-reviews-list">
          {reviews.map((r, i) => (
            <div key={i} className="v2-review">
              <div className="v2-review-stars">★★★★★</div>
              <p className="v2-review-text">"{r.t}"</p>
              <div className="v2-review-foot">
                <span className="v2-review-name">~ {r.n}</span>
                <span className="v2-review-tag">{r.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Journal ----------
function V2Journal() {
  const { lang } = window.useStore();
  const entries = lang === "se" ? [
    { tag:"Berättelse", title:"Det första kärlet som kom tillbaka", lead:"Mary i Vasastan skickade in ett glas hon haft i sju år.", read:"4 min", c1:"var(--blush-bold)", c2:"var(--terra)", img:"vessel · paper · letter" },
    { tag:"Recept",     title:"November · noter som rör sig", lead:"Tre toner och en söndagseftermiddag.", read:"3 min", c1:"var(--sage-bold)", c2:"var(--moss-2)", img:"still life · dried flowers" },
    { tag:"Verkstad",   title:"Söndagens långsamma kväll", lead:"Te, doft, samtal. En kort rapport från Doftverkstaden.", read:"2 min", c1:"var(--mustard)", c2:"var(--plum)", img:"workshop · hands · bowl" }
  ] : [
    { tag:"Story",     title:"The first vessel that came back", lead:"Mary from Vasastan returned a jar she'd kept for seven years.", read:"4 min", c1:"var(--blush-bold)", c2:"var(--terra)", img:"vessel · paper · letter" },
    { tag:"Recipe",    title:"November · notes that move", lead:"Three tones and a Sunday afternoon.", read:"3 min", c1:"var(--sage-bold)", c2:"var(--moss-2)", img:"still life · dried flowers" },
    { tag:"Workshop",  title:"Sunday's slow evening", lead:"Tea, scent, conversation. A short report from Scent Atelier.", read:"2 min", c1:"var(--mustard)", c2:"var(--plum)", img:"workshop · hands · bowl" }
  ];
  return (
    <section className="v2-journal-wrap">
      <header className="v2-sec-head">
        <div>
          <div className="v2-sec-eyebrow">{lang==="se"?"Dagbok":"Journal"}</div>
          <h2 className="v2-sec-title" dangerouslySetInnerHTML={{__html:
            lang==="se" ? `Långsamma <span class="it">anteckningar.</span>` : `Slow <span class="it">notes.</span>`
          }} />
        </div>
        <p className="v2-sec-sub">{lang==="se"?"Recept, berättelser och kvällar som gått långsamt.":"Recipes, stories and evenings that went slowly."}</p>
      </header>
      <div className="v2-journal">
        {entries.map((e, i) => (
          <article key={i} className="v2-journal-card">
            <div className="v2-journal-img" style={{["--c1"]: e.c1, ["--c2"]: e.c2}}>
              <span className="placeholder">{e.img}</span>
            </div>
            <span className="v2-journal-tag">{e.tag}</span>
            <h3 className="v2-journal-title">{e.title}</h3>
            <p className="v2-journal-lead">{e.lead}</p>
            <span className="v2-journal-read">{lang==="se"?"läs":"read"} ({e.read}) →</span>
          </article>
        ))}
      </div>
    </section>
  );
}

// ---------- Newsletter ----------
function V2Newsletter() {
  const { lang } = window.useStore();
  return (
    <section className="v2-newsletter">
      <div className="v2-newsletter-inner">
        <h2 dangerouslySetInnerHTML={{__html:
          lang==="se" ? `En mjuk <span class="it">hälsning,</span><br/>några gånger om året.` : `A soft <span class="it">letter,</span><br/>a few times a year.`
        }} />
        <p>{lang==="se"?"Nya recept, mästarklasser och små berättelser. Aldrig spam, alltid långsamt.":"New recipes, workshops and small stories. Never spam, always slow."}</p>
        <form className="v2-newsletter-form" onSubmit={(e) => { e.preventDefault(); }}>
          <input type="email" placeholder={lang==="se"?"din e-post":"your email"} />
          <button type="submit">{lang==="se"?"Anmäl mig":"Sign me up"} →</button>
        </form>
        <div className="v2-newsletter-foot">{lang==="se"?"Få 50 kr på första ljuset när du anmäler dig.":"Get 50 kr off your first candle when you sign up."}</div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function V2Footer() {
  const { lang } = window.useStore();
  const L = v2T[lang];
  return (
    <footer className="v2-footer">
      <div className="v2-footer-inner">
        <div>
          <div className="v2-footer-brand">
            ANASTASIAS LJUS
            <small>~ apotek för känslor ~</small>
          </div>
          <p className="v2-footer-blurb">{lang==="se"
            ? "Skandinaviskt rum för dofter, ritualer och långsamhet. Stockholm, sedan 2021."
            : "A Scandinavian room for scents, rituals and slowness. Stockholm, since 2021."}</p>
        </div>
        <div>
          <h4>{lang==="se"?"Studio":"Studio"}</h4>
          <ul>
            <li>Stockholm · Sverige</li>
            <li><a href="mailto:hej@anastasiasljus.se">hej@anastasiasljus.se</a></li>
            <li><a href="#">@anastasiasljus</a></li>
            <li><a href="#">{lang==="se"?"Boka privat sällskap":"Private gathering"}</a></li>
          </ul>
        </div>
        <div>
          <h4>{lang==="se"?"Utforska":"Explore"}</h4>
          <ul>
            <li><a href="#moods">{L.nav.collections}</a></li>
            <li><a href="#workshops">{L.nav.workshops}</a></li>
            <li><a href="#aura">AURA</a></li>
            <li><a href="#vessel">{L.nav.vessel}</a></li>
            <li><a href="#">{lang==="se"?"Dagbok":"Journal"}</a></li>
          </ul>
        </div>
        <div>
          <h4>{lang==="se"?"Praktiskt":"Practical"}</h4>
          <ul>
            <li><a href="#">{lang==="se"?"Frakt & retur":"Shipping & returns"}</a></li>
            <li><a href="#">{lang==="se"?"Frågor & svar":"FAQ"}</a></li>
            <li><a href="#">{lang==="se"?"Återförsäljare":"Stockists"}</a></li>
            <li><a href="#">{lang==="se"?"Integritet":"Privacy"}</a></li>
          </ul>
        </div>
      </div>
      <div className="v2-footer-bottom">
        <span>© Anastasias ljus · MMXXI–MMXXVI</span>
        <div className="v2-footer-bottom-right">
          <span>Stockholm · 59°N · 18°E</span>
          <span>SE · EN</span>
        </div>
      </div>
    </footer>
  );
}

window.V2Page = V2Page;
