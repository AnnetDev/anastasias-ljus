// Anastasias ljus — content + i18n + data
// Bilingual SE/EN. Tone: warm, intimate, slow.

window.AL_DATA = (function () {

  // Moods drive collections, quiz, vessel calculator and product taxonomy
  const moods = [
    {
      id: "calm",
      se: { name: "Stillhet & vila",      sub: "lugnet före natten",         whisper: "Andas långsamt. Dagen lägger sig till ro." },
      en: { name: "Calm & rest",          sub: "the hush before night",      whisper: "Breathe slowly. The day is settling." },
      tone: "var(--sage)",
      notes_se: ["lavendel", "kashmirved", "vit te"],
      notes_en: ["lavender",  "cashmere wood", "white tea"],
      ritual_se: "Tänd vid solnedgång. Låt brinna 40 minuter.",
      ritual_en: "Light at sunset. Burn for 40 minutes.",
    },
    {
      id: "warmth",
      se: { name: "Värme & omfamning",    sub: "som filten i fönstret",      whisper: "Som ett ljus i fönstret en novemberkväll." },
      en: { name: "Warmth & comfort",     sub: "like the blanket by the window", whisper: "Like a single light in the window on a November evening." },
      tone: "var(--blush)",
      notes_se: ["vanilj", "tonkaböna", "rökt cederträ"],
      notes_en: ["vanilla", "tonka bean", "smoked cedar"],
      ritual_se: "Tänd när du kommer hem. Andas in tre gånger.",
      ritual_en: "Light when you come home. Take three breaths in.",
    },
    {
      id: "joy",
      se: { name: "Glädje & nostalgi",    sub: "barndomens kök",             whisper: "Doften av något du nästan glömt." },
      en: { name: "Joy & nostalgia",      sub: "a childhood kitchen",        whisper: "The scent of something you almost forgot." },
      tone: "var(--rose)",
      notes_se: ["honung", "saffran", "torkad ros"],
      notes_en: ["honey", "saffron", "dried rose"],
      ritual_se: "Tänd vid söndagens kaffe.",
      ritual_en: "Light with your Sunday coffee.",
    },
    {
      id: "inspiration",
      se: { name: "Inspiration",          sub: "tankar som rör sig",         whisper: "För arbetet som du inte vill skynda igenom." },
      en: { name: "Inspiration",          sub: "thoughts beginning to move", whisper: "For the work you don't want to rush." },
      tone: "var(--olive)",
      notes_se: ["bergamott", "salvia", "svart peppar"],
      notes_en: ["bergamot", "sage", "black pepper"],
      ritual_se: "Tänd vid skrivbordet. En timme — utan telefon.",
      ritual_en: "Light at your desk. One hour — phone away.",
    },
    {
      id: "freedom",
      se: { name: "Frihet & sommar",      sub: "minnen av skärgården",       whisper: "Salt i håret. Solen ännu kvar i huden." },
      en: { name: "Freedom & summer",     sub: "memories of the archipelago", whisper: "Salt in your hair. Sun still on your skin." },
      tone: "var(--sky)",
      notes_se: ["fikonblad", "havsmist", "vit mossa"],
      notes_en: ["fig leaf", "sea mist", "white moss"],
      ritual_se: "Tänd när fönstret står öppet.",
      ritual_en: "Light with the window open.",
    },
    {
      id: "ritual",
      se: { name: "Ritual & fokus",       sub: "tid avsatt åt dig själv",    whisper: "Ett ögonblick, satt åt sidan, bara för dig." },
      en: { name: "Ritual & focus",       sub: "time set aside for you",     whisper: "A moment, set aside, only for you." },
      tone: "var(--amber)",
      notes_se: ["rökelse", "myrra", "torkad apelsin"],
      notes_en: ["incense", "myrrh", "dried orange"],
      ritual_se: "Tänd före din morgonpromenad.",
      ritual_en: "Light before your morning walk.",
    },
  ];

  // Products — emotional names, not "rose vanilla". Tied to a mood.
  const products = [
    {
      id: "morgondimma",
      mood: "calm",
      se: { name: "Morgondimma",          tag: "för stillhet" },
      en: { name: "Morning Mist",         tag: "for stillness" },
      ml: 220, price: 480,
      whisper_se: "En tystnad som doftar av skog efter regn.",
      whisper_en: "A silence that smells of forest after rain.",
    },
    {
      id: "novemberljus",
      mood: "warmth",
      se: { name: "Novemberljus",         tag: "för värme" },
      en: { name: "November Light",       tag: "for warmth" },
      ml: 220, price: 480,
      whisper_se: "Som att stänga dörren bakom sig en kall kväll.",
      whisper_en: "Like closing the door behind you on a cold evening.",
    },
    {
      id: "mormorskok",
      mood: "joy",
      se: { name: "Mormors kök",          tag: "för nostalgi" },
      en: { name: "Grandmother's Kitchen", tag: "for nostalgia" },
      ml: 220, price: 480,
      whisper_se: "Söndag, klockan tre. Du kommer ihåg.",
      whisper_en: "Sunday, three o'clock. You remember.",
    },
    {
      id: "skrivbord",
      mood: "inspiration",
      se: { name: "Skrivbordet",          tag: "för fokus" },
      en: { name: "The Writing Desk",     tag: "for focus" },
      ml: 220, price: 520,
      whisper_se: "För tankar som börjat röra sig men ännu inte fått ord.",
      whisper_en: "For thoughts that have begun to move but not yet found words.",
    },
    {
      id: "skargard",
      mood: "freedom",
      se: { name: "Skärgården",           tag: "för minnen" },
      en: { name: "Archipelago",         tag: "for memory" },
      ml: 220, price: 520,
      whisper_se: "Juli. En holme. Vatten mot trä.",
      whisper_en: "July. A small island. Water against wood.",
    },
    {
      id: "norrsken",
      mood: "ritual",
      se: { name: "Norrsken",             tag: "för ritual" },
      en: { name: "Aurora",               tag: "for ritual" },
      ml: 220, price: 540,
      whisper_se: "Det du gör innan dagen får börja.",
      whisper_en: "What you do before the day is allowed to begin.",
    },
  ];

  // Workshops
  const workshops = [
    {
      id: "scent-making",
      date_se: "lör 7 juni · 14:00",
      date_en: "Sat 7 June · 14:00",
      se: { name: "Doftverkstad", lead: "Skapa ditt eget ljus, från ml till mening.", who: "vuxen · 3 timmar" },
      en: { name: "Scent Atelier", lead: "Compose your own candle, from ml to meaning.", who: "adult · 3 hours" },
      price: 850, seats_left: 4,
    },
    {
      id: "family",
      date_se: "sön 15 juni · 11:00",
      date_en: "Sun 15 June · 11:00",
      se: { name: "Familjekväll i ljus", lead: "Vuxna och barn rullar bivax tillsammans.", who: "barn 6+ · 90 min" },
      en: { name: "Family evening of light", lead: "Adults and children roll beeswax together.", who: "ages 6+ · 90 min" },
      price: 450, seats_left: 8,
    },
    {
      id: "private",
      date_se: "boka i tysthet",
      date_en: "private booking",
      se: { name: "Privat sällskap", lead: "En kväll, en doft, ditt sällskap. Hemma eller hos oss.", who: "4–12 gäster" },
      en: { name: "Private gathering", lead: "An evening, a scent, your own circle. At home or with us.", who: "4–12 guests" },
      price: 4800, seats_left: null,
    },
    {
      id: "creative-evening",
      date_se: "tors 19 juni · 18:30",
      date_en: "Thu 19 June · 18:30",
      se: { name: "Skapande kväll", lead: "Te, doft, samtal. En långsam kväll.", who: "vuxen · 2 timmar" },
      en: { name: "A creative evening", lead: "Tea, scent, slow conversation.", who: "adult · 2 hours" },
      price: 380, seats_left: 6,
    },
  ];

  // Vessel calculator — scent options
  const scents = [
    { id:"lavender",  se:{ name:"Lavendel & kashmir" },      en:{ name:"Lavender & cashmere" },      hue:"var(--sage)" },
    { id:"vanilla",   se:{ name:"Vanilj & rökt ceder" },     en:{ name:"Vanilla & smoked cedar" },   hue:"var(--blush)" },
    { id:"honey",     se:{ name:"Honung & torkad ros" },     en:{ name:"Honey & dried rose" },       hue:"var(--rose)" },
    { id:"bergamot",  se:{ name:"Bergamott & salvia" },      en:{ name:"Bergamot & sage" },          hue:"var(--olive)" },
    { id:"figleaf",   se:{ name:"Fikonblad & havsmist" },    en:{ name:"Fig leaf & sea mist" },      hue:"var(--sky)" },
    { id:"incense",   se:{ name:"Rökelse & torkad apelsin" }, en:{ name:"Incense & dried orange" },  hue:"var(--amber)" },
  ];

  // i18n strings (UI chrome)
  const t = {
    se: {
      nav: { home:"Hem", apotek:"Apotek för känslor", collections:"Kollektioner", workshops:"Mästarklasser", aura:"AURA", vessel:"Ditt kärl", story:"Berättelsen", journal:"Dagbok" },
      cta: { explore:"Utforska", findScent:"Hitta din doft", bookWorkshop:"Boka plats", returnVessel:"Lämna tillbaka kärl", sendVessel:"Skicka in ditt kärl", lightOne:"Tänd ett ljus", addCart:"Lägg i påsen", viewBag:"Påsen", continue:"Fortsätt", back:"Tillbaka", begin:"Börja", restart:"Börja om", checkout:"Till kassan" },
      hero_kicker: "Apotek för känslor",
      hero_h: "Du väljer inte en doft.\nDu väljer hur du vill känna.",
      hero_sub: "Ett skandinaviskt rum för dofter, ritualer och långsamhet.",
      apotek_h: "Apotek för känslor",
      apotek_p: "Här hittar du inte ett ljus — du hittar ett ögonblick.\nVarje doft är skriven som ett recept för en känsla. Tänd, andas, och låt kvällen bli mjukare.",
      collections_h: "Samlingar — efter känsla",
      collections_sub: "Inte efter färg eller storlek. Efter vad du behöver i kväll.",
      workshops_h: "Mästarklasser",
      workshops_sub: "Inte lektioner. Långsamma kvällar för händer och tankar.",
      aura_h: "AURA — ljusets cirkel",
      aura_sub: "Lämna tillbaka ditt tomma kärl. Vi rengör, fyller på, och berättelsen fortsätter.",
      aura_steps: ["Lämna","Vi rengör","Vi fyller","Du får bonus"],
      vessel_h: "Ditt kärl, din berättelse",
      vessel_sub: "Skicka in ett kärl du redan älskar — vi förvandlar det till ett ljus.",
      bag: { empty:"Påsen är tom. Den väntar.", total:"Summa", note:"Slå in mjukt, skriv ett kort.", noteLabel:"Lämna en hälsning" },
      qz: { title:"Hur vill du känna dig i kväll?", sub:"Ett par mjuka frågor. Vi viskar tillbaka en doft.", q1:"Det här är en kväll för…", q2:"Ditt sällskap är…", q3:"När du tänder ljuset vill du att rummet ska kännas…", a_alone:["ensamhet, det goda slaget","två — bara du och någon","mindre sällskap","ett rum fullt av röster"], a_room:["som efter regn","som en filt","som ett gammalt minne","som en ny tanke"], result:"Vi viskar:", showMe:"Visa mig", askMe:"Fråga annorlunda" },
      vc: { title:"Ditt kärl, din berättelse", sub:"Skicka in ett tomt kärl du redan älskar — eller välj ett av våra. Vi gjuter, doftar och skickar tillbaka.", q1:"Volym (ml)", q2:"En känsla att gjuta in", q3:"En doft", q4:"En hälsning på vaxet", placeholder:"valfritt, kort", est:"Beräknad kostnad", burn:"Brinntid", send:"Skicka in", reservation:"Du betalar först när vi sett kärlet." },
      ar: { title:"AURA — ljusets cirkel", sub:"Returnera ditt tomma kärl. Det blir rengjort, omfyllt och får ett nytt namn. Du får bonus till nästa ljus eller en mästarklass.", q1:"Antal kärl du lämnar tillbaka", q2:"Hämtning eller inlämning?", a_q2:["Skicka in (frakt på oss)","Lämna i Stockholm","Boka hämtning"], q3:"Vad vill du ha tillbaka?", a_q3:["Bonus till nästa köp","Plats på en mästarklass","Doften växer — en mindre present"], confirm:"Bekräfta returen", bonus:"Beräknad bonus", continues:"Berättelsen fortsätter." },
      lang: { se:"Svenska", en:"English" },
      footer: { studio:"Studio · Stockholm", contact:"Kontakt", instagram:"Instagram", journal:"Dagbok", newsletter:"Få en mjuk hälsning några gånger om året.", email:"din e-post", join:"Anmäl", legal:"© Anastasias ljus" }
    },
    en: {
      nav: { home:"Home", apotek:"Apothecary of feelings", collections:"Collections", workshops:"Workshops", aura:"AURA", vessel:"Your vessel", story:"Story", journal:"Journal" },
      cta: { explore:"Explore", findScent:"Find your scent", bookWorkshop:"Reserve a place", returnVessel:"Return a vessel", sendVessel:"Send in your vessel", lightOne:"Light one", addCart:"Add to bag", viewBag:"Bag", continue:"Continue", back:"Back", begin:"Begin", restart:"Begin again", checkout:"To checkout" },
      hero_kicker: "Apothecary of feelings",
      hero_h: "You don't choose a scent.\nYou choose how to feel.",
      hero_sub: "A Scandinavian room for scents, rituals and slowness.",
      apotek_h: "Apothecary of feelings",
      apotek_p: "Here you don't find a candle — you find a moment.\nEach scent is written as a prescription for a feeling. Light it, breathe, and let the evening grow softer.",
      collections_h: "Collections — by feeling",
      collections_sub: "Not by colour or size. By what you need this evening.",
      workshops_h: "Workshops",
      workshops_sub: "Not classes. Slow evenings for hands and thoughts.",
      aura_h: "AURA — the circle of light",
      aura_sub: "Return your empty vessel. We clean it, refill it, and the story continues.",
      aura_steps: ["You return","We clean","We refill","You receive"],
      vessel_h: "Your vessel, your story",
      vessel_sub: "Send in a vessel you already love — we turn it into a candle.",
      bag: { empty:"Your bag is quiet, still waiting.", total:"Total", note:"Wrapped softly, with a card.", noteLabel:"Leave a small message" },
      qz: { title:"How do you want to feel tonight?", sub:"A few soft questions. We whisper back a scent.", q1:"This is an evening for…", q2:"Your company is…", q3:"When you light the candle, you want the room to feel…", a_alone:["solitude — the good kind","two — only you and one","a small circle","a room full of voices"], a_room:["like after rain","like a blanket","like an old memory","like a new thought"], result:"We whisper:", showMe:"Show it to me", askMe:"Ask differently" },
      vc: { title:"Your vessel, your story", sub:"Send in an empty vessel you already love — or pick one of ours. We pour, scent and send it back.", q1:"Volume (ml)", q2:"A feeling to pour in", q3:"A scent", q4:"A small message on the wax", placeholder:"optional, brief", est:"Estimated cost", burn:"Burn time", send:"Send it in", reservation:"You only pay once we've seen the vessel." },
      ar: { title:"AURA — the circle of light", sub:"Return your empty vessel. It will be cleaned, refilled and given a new name. You receive a token toward your next candle or a workshop.", q1:"Vessels you are returning", q2:"Send in or drop off?", a_q2:["Send in (shipping on us)","Drop off in Stockholm","Book a pickup"], q3:"What would you like back?", a_q3:["A token toward your next purchase","A place at a workshop","The scent grows — a small gift"], confirm:"Confirm return", bonus:"Estimated token", continues:"The story continues." },
      lang: { se:"Svenska", en:"English" },
      footer: { studio:"Studio · Stockholm", contact:"Contact", instagram:"Instagram", journal:"Journal", newsletter:"A soft note a few times a year.", email:"your email", join:"Subscribe", legal:"© Anastasias ljus" }
    }
  };

  return { moods, products, workshops, scents, t };
})();
