import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getTranslations } from "./ui_translations";
import { useTheme } from "../context/ThemeContext";

/* ─────────────────────── DATA ─────────────────────── */
const QUOTES = [
  "Satyameva Jayate — Truth alone triumphs.",
  "Justice must be accessible in every language.",
  "Nyaya sabke liye, bina bhedbhaav ke.",
  "Law protects dignity, equality, and constitutional rights.",
  "Samvidhan is the guiding light of governance.",
];

/** UI language labels (BJCC reference) → API/UI translation keys */
const BJCC_LANGUAGES = [
  "English",
  "हिंदी",
  "বাংলা",
  "తెలుగు",
  "मराठी",
  "தமிழ்",
  "ગુજરાતી",
  "ಕನ್ನಡ",
  "മലയാളം",
  "ਪੰਜਾਬੀ",
  "ଓଡ଼ିଆ",
  "অসমীয়া",
  "मैथिली",
  "संस्कृत",
  "سندھی",
  "नेपाली",
  "डोगरी",
  "कोंकणी",
  "बोडो",
  "মৈতৈলোন্",
  "اُردُو",
  "کٲشُر",
];

const LABEL_TO_LANG = {
  English: "en",
  हिंदी: "hi",
  বাংলা: "bn",
  తెలుగు: "te",
  मराठी: "mr",
  தமிழ்: "ta",
  ગુજરાતી: "gu",
  ಕನ್ನಡ: "kn",
  മലയാളം: "ml",
  ਪੰਜਾਬੀ: "pa",
  ଓଡ଼ିଆ: "or",
  অসমীয়া: "as",
  मैथिली: "mai",
  संस्कृत: "sa",
  سندھی: "sd",
  नेपाली: "ne",
  डोगरी: "doi",
  कोंकणी: "kok",
  बोडो: "brx",
  মৈতৈলোন্: "mni",
  اُردُو: "ur",
  کٲشُر: "ks",
};

const FEATURES = [
  {
    icon: "⚖️",
    title: "Multilingual Justice",
    desc: "Access judgments in English, Hindi, Dogri, Kashmiri & Urdu — powered by Bhashini ASR + Translation.",
    delay: "0s",
    offset: "0px",
  },
  {
    icon: "🔍",
    title: "Judicial Search",
    desc: "Search 50,000+ cases from the Supreme Court, High Courts & Subordinate Courts instantly.",
    delay: "0.4s",
    offset: "-14px",
  },
  {
    icon: "🤖",
    title: "AI Legal Assistant",
    desc: "Real-time conversational AI that summarises case law and explains legal concepts in plain language.",
    delay: "0.8s",
    offset: "-6px",
  },
  {
    icon: "🎙️",
    title: "Voice-First UX",
    desc: "Dictate queries & hear verdicts read aloud — making justice accessible for citizens of all literacy levels.",
    delay: "1.2s",
    offset: "-20px",
  },
];

const STATS = [
  { value: "50K+", label: "Judicial Documents" },
  { value: "5", label: "Indian Languages" },
  { value: "3", label: "Court Tiers" },
  { value: "∞", label: "Access to Justice" },
];

const TESTIMONIALS = [
  {
    quote: "Bharat Judicial Court Connect transformed how our NGO advises rural communities on land disputes.",
    author: "Priya Sharma",
    role: "Legal Aid Volunteer, Rajasthan",
    delay: "0s",
  },
  {
    quote: "Finally, case law in Dogri. My clients in Jammu can understand their own rights.",
    author: "Adv. Vikram Singh",
    role: "District Court Advocate, Udhampur",
    delay: "0.6s",
  },
  {
    quote: "The Bhashini voice flow is revolutionary — we used it in our legal literacy camps across 12 villages.",
    author: "Meena Rathore",
    role: "Community Paralegal, MP",
    delay: "1.2s",
  },
];

const UI_TRANSLATIONS = {
  en: {
    hdrTitle: "Bharat Judicial Court Connect",
    hdrSub: "Multilingual legal access via ASR / Translation / TTS (prototype)",
    backBtn: "Back to Dashboard",
    searchLabel: "Search",
    courtLabel: "Court filter",
    langLabel: "Language",
    btnSearch: "Search",
    btnExamples: "Load examples",
    resultsHdr: "Precedents",
    btnOpen: "Open",
    btnOriginal: "Original page",
    btnSpeak: "Speak",
    assistantHdr: "Real-time Judicial Assistant (Bhashini flow)",
    assistantSub: "Dictate (ASR), translate/simplify, and get contextual legal summaries.",
    askPlaceholder: "Ask: What are key points on Aadhaar privacy?",
    btnAsk: "Ask",
    btnDictate: "Dictate (voice→text)",
    archHdr: "System Architecture",
    allCourts: "All courts",
    scIndia: "Supreme Court of India",
    hcIndia: "High Courts of India",
    subCourts: "Subordinate Courts",
  },
  hi: {
    hdrTitle: "भारत न्यायिक कोर्ट कनेक्ट",
    hdrSub: "एएसआर / अनुवाद / टीटीएस के माध्यम से बहुभाषी कानूनी पहुंच (प्रोटोटाइप)",
    backBtn: "डैशबोर्ड पर वापस जाएं",
    searchLabel: "खोजें",
    courtLabel: "अदालती फिल्टर",
    langLabel: "भाषा",
    btnSearch: "खोजें",
    btnExamples: "उदाहरण लोड करें",
    resultsHdr: "परिणाम",
    btnOpen: "खोलें",
    btnOriginal: "मूल पृष्ठ",
    btnSpeak: "बोलें",
    assistantHdr: "रीयल-टाइम न्यायिक सहायक (भाषिणी प्रवाह)",
    assistantSub: "डिक्टेट (एएसआर), अनुवाद/सरल बनाएं, और कानूनी विवरणी प्राप्त करें।",
    askPlaceholder: "पूछें: आधार गोपनीयता पर मुख्य बिंदु क्या हैं?",
    btnAsk: "पूछें",
    btnDictate: "डिक्टेट (आवाज→टेक्स्ट)",
    archHdr: "सिस्टम आर्किटेक्चर",
    allCourts: "सभी अदालतें",
    scIndia: "भारत का सर्वोच्च न्यायालय",
    hcIndia: "भारत के उच्च न्यायालय",
    subCourts: "अधीनस्थ न्यायालय",
  },
  doi: {
    hdrTitle: "भारत न्यायिक कोर्ट कनेक्ट",
    hdrSub: "एएसआर / अनुवाद / टीटीएस दे समर्थन कन्नै बहुभाषी कानूनी पहुंच",
    backBtn: "डैशबोर्ड पर वापस जाओ",
    searchLabel: "खोज्जो",
    courtLabel: "अदालती फिल्टर",
    langLabel: "भाषा",
    btnSearch: "खोज्जो",
    btnExamples: "उदाहरण लोड करो",
    resultsHdr: "नतीजे",
    btnOpen: "खोलो",
    btnOriginal: "असल सफा",
    btnSpeak: "बोलो",
    assistantHdr: "असली-समां न्यायिक सहायक (भाषिणी)",
    assistantSub: "डिक्टेट (एएसआर), अनुवाद करो ते कानूनी सारांश पाओ।",
    askPlaceholder: "पुच्छो: आधार गोपनीयता पर मुख्य गल्लां क्या न?",
    btnAsk: "पुच्छो",
    btnDictate: "डिक्टेट (आवाज→टेक्स्ट)",
    archHdr: "सिस्टम आर्किटेक्चर",
    allCourts: "सभै अदालतें",
    scIndia: "भारत दी उच्चतम न्यायालय",
    hcIndia: "भारत दे उच्च न्यायालय",
    subCourts: "तल्लियां अदालतें",
  },
  ks: {
    hdrTitle: "भारत न्यायिक अदालत कनेक्ट",
    hdrSub: "बहुभाषी कानूनी रसाई (ASR / तर्जुमा / TTS)",
    backBtn: "वापस डैशबोर्ड",
    searchLabel: "तलाश",
    courtLabel: "अदालत filter",
    langLabel: "ज़बान",
    btnSearch: "तलाश",
    btnExamples: "मिसालें",
    resultsHdr: "नतीजे",
    btnOpen: "खोलें",
    btnOriginal: "असल सफा",
    btnSpeak: "बोलें",
    assistantHdr: "रीयल-टाइम न्यायिक सहायक",
    assistantSub: "तर्जुमा ते कानूनी खुलासे हासिल करन।",
    askPlaceholder: "پوچھو: آدھار پرائیویسی کیا ہے؟",
    btnAsk: "پوچھیں",
    btnDictate: "آواز",
    archHdr: "سسٹم آرکیٹیکچر",
    allCourts: "سری أدالتیں",
    scIndia: "सुप्रीम कोर्ट",
    hcIndia: "हाई कोर्ट",
    subCourts: "अधिनस्थ अदालतें",
  },
  ur: {
    hdrTitle: "بھارت عدالتی کورٹ کنیکٹ",
    hdrSub: "کثیر لسانی قانونی رسائی (ASR / ترجمہ / TTS)",
    backBtn: "ڈیش بورڈ پر واپس جائیں",
    searchLabel: "تلاش",
    courtLabel: "عدالتی فلٹر",
    langLabel: "زبان",
    btnSearch: "تلاش کریں",
    btnExamples: "مثالیں لوڈ کریں",
    resultsHdr: "نتائج",
    btnOpen: "کھولیں",
    btnOriginal: "اصل صفحہ",
    btnSpeak: "بولیں",
    assistantHdr: "ریئل ٹائم عدالتی معاون",
    assistantSub: "قانونی خلاصے اور ترجمہ حاصل کریں۔",
    askPlaceholder: "پوچھیں: آدھار پرائیویسی پر اہم نکات کیا ہیں؟",
    btnAsk: "پوچھیں",
    btnDictate: "وائس",
    archHdr: "سسٹم آرکیٹیکچر",
    allCourts: "تمام عدالتیں",
    scIndia: "سپریم کورٹ آف انڈیا",
    hcIndia: "ہائی کورٹس آف انڈیا",
    subCourts: "ماتحت عدالتیں",
  },
};

const UI_EN_KEYS = {
  hdrTitle: "Bharat Judicial Court Connect",
  hdrSub: "Multilingual legal access via ASR / Translation / TTS (prototype)",
  quote1: "Satyameva Jayate — Truth alone triumphs.",
  quote2: "Justice must be accessible in every language.",
  quote3: "Nyaya sabke liye, bina bhedbhaav ke.",
  quote4: "Law protects dignity, equality, and constitutional rights.",
  quote5: "Samvidhan is the guiding light of governance.",
  navExplore: "Explore",
  navFeatures: "Features",
  navSearch: "Search",
  navAssistant: "AI Assistant",
  navAbout: "About",
  navSignIn: "Sign in",
  badgePoweredBy: "Enjoy with AI · Powered by Bhashini",
  heroCtaSearch: "Search Case Law",
  heroCtaAsk: "Ask AI Assistant",
  whyLabel: "Why BJCC",
  whyTitle: "Justice, in every Indian language.",
  whySub:
    "A full-stack multilingual legal platform bridging the gap between citizens and the Indian judicial system through ASR, AI translation, and voice synthesis.",
  featureTitle1: "Multilingual Justice",
  featureTitle2: "Judicial Search",
  featureTitle3: "AI Legal Assistant",
  featureTitle4: "Voice-First UX",
  featureDesc1:
    "Access judgments in English, Hindi, Dogri, Kashmiri & Urdu — powered by Bhashini ASR + Translation.",
  featureDesc2:
    "Search 50,000+ cases from the Supreme Court, High Courts & Subordinate Courts instantly.",
  featureDesc3:
    "Real-time conversational AI that summarises case law and explains legal concepts in plain language.",
  featureDesc4:
    "Dictate queries & hear verdicts read aloud — making justice accessible for citizens of all literacy levels.",
  stat1: "Judicial Documents",
  stat2: "Indian Languages",
  stat3: "Court Tiers",
  stat4: "Access to Justice",
  searchDbLabel: "Judicial Database",
  searchTitle: "Search case law.",
  searchLabel: "Search",
  courtLabel: "Court filter",
  allCourts: "All courts",
  scIndia: "Supreme Court of India",
  hcIndia: "High Courts of India",
  subCourts: "Subordinate Courts",
  btnSearch: "Search",
  btnExamples: "Load examples",
  resultsHdr: "Precedents",
  btnOpen: "Open",
  btnOriginal: "Original page",
  btnSpeak: "Speak",
  tabSearch: "Search",
  tabKanoon: "Bharat Judicial Court",
  kanoonTitle: "Bharat Judicial Court Connect explore",
  kanoonRefresh: "Refresh",
  kanoonEmpty: "No recent legal cases loaded. Try clicking Refresh Feed.",
  assistantFlowLabel: "Bhashini AI Flow",
  assistantHdr: "Real-time Judicial Assistant (Bhashini flow)",
  assistantSub: "Dictate (ASR), translate/simplify, and get contextual legal summaries.",
  assistantQuickEmpty: "Ask any legal question below…",
  askPlaceholder: "Ask: What are key points on Aadhaar privacy?",
  btnAsk: "Ask",
  whoYou: "You",
  whoAssistant: "AI Assistant",
  assistantSuggested1: "What is Article 21?",
  assistantSuggested2: "Explain Kesavananda Bharati case",
  assistantSuggested3: "Rights of arrested persons in India",
  impactLabel: "Impact Stories",
  impactTitle: "Voices from the field.",
  testimonialQuote1:
    "Bharat Judicial Court Connect transformed how our NGO advises rural communities on land disputes.",
  testimonialQuote2:
    "Finally, case law in Dogri. My clients in Jammu can understand their own rights.",
  testimonialQuote3:
    "The Bhashini voice flow is revolutionary — we used it in our legal literacy camps across 12 villages.",
  testimonialRole1: "Legal Aid Volunteer, Rajasthan",
  testimonialRole2: "District Court Advocate, Udhampur",
  testimonialRole3: "Community Paralegal, MP",
  ctaTitle: "Every citizen deserves to know their rights.",
  ctaSub:
    "Start exploring Indian case law in your language today — no legal expertise required.",
  ctaBrowseJudgments: "Browse Judgments",
  ctaBrowseLaws: "Browse Laws",
  ctaLogin: "Sign In",
  footerSub:
    "A prototype under the Bhashini initiative — Government of India.\nMultilingual legal access for every Indian citizen.",
  footerBrowseLaws: "Browse Laws",
  footerJudgments: "Judgments",
  footerMicropayment: "Offline Micropayment",
  footerApiDocs: "API Docs",
  footerLogin: "Login",
};

/* ─────────────────────── UTILS ─────────────────────── */
function langToVoice(lang) {
  return { en: "en-IN", hi: "hi-IN", doi: "hi-IN", ur: "ur-PK", ks: "hi-IN" }[lang] || "en-IN";
}

function stripHtml(text) {
  const raw = String(text || "");
  if (typeof document !== "undefined") {
    const ta = document.createElement("textarea");
    ta.innerHTML = raw;
    return ta.value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }
  return raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function waitForVoices() {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) { resolve([]); return; }
    const now = window.speechSynthesis.getVoices();
    if (now.length) { resolve(now); return; }
    const done = () => { window.speechSynthesis.removeEventListener("voiceschanged", done); resolve(window.speechSynthesis.getVoices()); };
    window.speechSynthesis.addEventListener("voiceschanged", done);
    setTimeout(done, 1200);
  });
}

async function chooseVoice(lang) {
  const voices = await waitForVoices();
  const wanted = langToVoice(lang).toLowerCase();
  return voices.find((v) => (v.lang || "").toLowerCase() === wanted) ||
    voices.find((v) => (v.lang || "").toLowerCase().startsWith(wanted.split("-")[0])) ||
    voices.find((v) => (v.lang || "").toLowerCase().startsWith("en")) || null;
}

async function speakText(text, lang) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const voice = await chooseVoice(lang);
    const chunks = String(text || "").match(/[^.!?]+[.!?]?/g) || [String(text || "")];
    for (const chunk of chunks) {
      const c = chunk.trim();
      if (!c) continue;
      await new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(c);
        u.lang = langToVoice(lang);
        if (voice) u.voice = voice;
        u.rate = 0.95;
        u.onend = () => resolve(true);
        u.onerror = () => resolve(false);
        window.speechSynthesis.speak(u);
      });
    }
  }
}

async function apiGet(path) {
  const token = localStorage.getItem("isi_token") || "";
  const r = await fetch(path, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  if (r.status === 401) { localStorage.removeItem("isi_token"); window.location.href = "/login?msg=Session+expired.+Please+login+again."; return null; }
  return await r.json();
}

async function apiPost(path, body) {
  const token = localStorage.getItem("isi_token") || "";
  const r = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
  if (r.status === 401) { localStorage.removeItem("isi_token"); window.location.href = "/login?msg=Session+expired.+Please+login+again."; return null; }
  return await r.json();
}

/* ─────────────────────── MAIN COMPONENT ─────────────────────── */
export default function IndiaInnovation() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [q, setQ] = useState("Aadhaar privacy");
  const [court, setCourt] = useState("Supreme Court of India");
  const [lang, setLang] = useState("en");
  const [hits, setHits] = useState([]);
  const [kanoonRecent, setKanoonRecent] = useState([]);
  const [resultsEmpty, setResultsEmpty] = useState(true);
  const [resultsMessage, setResultsMessage] = useState("Run a search to see results.");
  const [assistantMsg, setAssistantMsg] = useState("");
  const [chat, setChat] = useState([]);
  const [whoChip, setWhoChip] = useState("Account");
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [quoteText, setQuoteText] = useState(QUOTES[0]);
  const [quoteClass, setQuoteClass] = useState("");
  const [searchCache, setSearchCache] = useState({});
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState("search");
  const [uiI18n, setUiI18n] = useState({});
  const chatLogRef = useRef(null);
  const heroRef = useRef(null);
  const langWrapRef = useRef(null);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLangDisplay, setSelectedLangDisplay] = useState("English");

  // Ikjunim 3D Cylindrical Carousel states & refs
  const featuresContainerRef = useRef(null);
  const ringRef = useRef(null);
  const triangleCanvasRef = useRef(null);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  // Scroll tracking effect to update rotation percentage & active feature index (highly optimized/lag-free)
  useEffect(() => {
    const handleScroll = () => {
      const el = featuresContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewHeight = window.innerHeight;
      const maxScroll = sectionHeight - viewHeight;
      const rotationMaxScroll = Math.max(1, maxScroll - viewHeight);

      const scrolled = -rect.top;
      let pct = 0;
      if (scrolled >= 0 && scrolled <= rotationMaxScroll) {
        pct = scrolled / rotationMaxScroll;
      } else if (scrolled > rotationMaxScroll) {
        pct = 1;
      }

      // Direct DOM style mutation — completely bypasses React virtual DOM overhead during scrolling
      const ring = ringRef.current;
      if (ring) {
        ring.style.transform = `rotateY(${pct * -270}deg)`;
      }

      // Skip React state re-renders unless the active panel index actually changes
      const idx = Math.min(Math.round(pct * 3), 3);
      setActiveFeatureIdx((prev) => (prev !== idx ? idx : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll(); // Initial position setup

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Vertical Dot Navigation Scroll Spy
  useEffect(() => {
    const handleScrollNav = () => {
      const sections = ['top', 'why-bjcc-intro', 'features-3d', 'about'];
      let current = 'top';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScrollNav, { passive: true });
    handleScrollNav();
    return () => window.removeEventListener("scroll", handleScrollNav);
  }, []);

  // Smooth click navigation to target feature by scrolling window scroll track
  const scrollToFeature = (idx) => {
    const el = featuresContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionHeight = rect.height;
    const viewHeight = window.innerHeight;
    const maxScroll = sectionHeight - viewHeight;
    const rotationMaxScroll = Math.max(1, maxScroll - viewHeight);

    const scrollTop = window.scrollY + rect.top + (idx / 3) * rotationMaxScroll;
    window.scrollTo({
      top: scrollTop,
      behavior: "smooth"
    });
  };

  // Ikjunim-style floating wireframe triangle particles animation
  useEffect(() => {
    const canvas = triangleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    const triangles = [];
    const NUM = 55;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Spawn triangles randomly across the viewport
    for (let i = 0; i < NUM; i++) {
      const size = 6 + Math.random() * 28;
      triangles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.008,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.12 - Math.random() * 0.2,
        alpha: 0.06 + Math.random() * 0.22,
        // Some render as tiny dots, some as triangles
        isDot: Math.random() < 0.35,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      triangles.forEach((t) => {
        // Drift upward and wrap
        t.x += t.vx;
        t.y += t.vy;
        t.rot += t.rotSpeed;

        if (t.y + t.size < 0) {
          t.y = canvas.height + t.size;
          t.x = Math.random() * canvas.width;
        }
        if (t.x < -t.size * 2) t.x = canvas.width + t.size;
        if (t.x > canvas.width + t.size * 2) t.x = -t.size;

        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.rot);
        ctx.globalAlpha = t.alpha;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 0.8;

        if (t.isDot) {
          // Tiny filled dot
          ctx.fillStyle = "rgba(255,255,255,0.5)";
          ctx.beginPath();
          ctx.arc(0, 0, t.size * 0.18, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Wireframe triangle (outline only)
          const h = t.size;
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.6);
          ctx.lineTo(h * 0.52, h * 0.4);
          ctx.lineTo(-h * 0.52, h * 0.4);
          ctx.closePath();
          ctx.stroke();
        }

        ctx.restore();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const HERO_SLIDES = useMemo(() => [
    {
      id: "voice",
      img: "https://static.vecteezy.com/system/resources/previews/034/881/006/large_2x/ai-generated-ai-robot-judge-decides-cases-modern-judicial-system-judge-with-automation-from-android-free-photo.jpg",
      title: "Voice-First Legal UX",
      desc: "Speak naturally in your native language for instant judicial dictation and search.",
      badge1Title: "ASR DICTATION",
      badge1Text: "🎙️ Active · \"Article 21 privacy\"",
      badge2Title: "NATIVE SPEECH",
      badge2Text: "⚡ Bhashini TTS · Enabled",
    },
    {
      id: "search",
      img: "/judicial-search.png",
      title: "Smart Judicial Search",
      desc: "Lightning-fast semantic search across supreme court and high court judgments.",
      badge1Title: "KANOON FEED",
      badge1Text: "⚡ Instant Cache · 0ms Latency",
      badge2Title: "SEMANTIC MATCH",
      badge2Text: "🔍 High Courts & SC",
    },
  ], []);

  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [HERO_SLIDES.length]);

  const [activeHeadlineSlide, setActiveHeadlineSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeadlineSlide((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  /* ── Scroll fade-in observer ── */
  useEffect(() => {
    const els = document.querySelectorAll('.scroll-fade-in');
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });

  /* ── Auth / Init ── */
  useEffect(() => {
    const token = localStorage.getItem("isi_token") || "";
    (async () => {
      if (token) {
        try {
          const r = await fetch("/api/innovation/auth/me", { headers: { Authorization: `Bearer ${token}` } });
          if (r.ok) { const me = await r.json(); const who = me?.user?.name || me?.user?.email; if (who) setWhoChip(who); }
          else if (r.status === 401) localStorage.removeItem("isi_token");
        } catch { /* ignore */ }
      }
      setResultsMessage("Type your query and click Search.");
    })();
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onDoc = (e) => {
      if (langWrapRef.current && !langWrapRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [langOpen]);

  /* ── Chat scroll ── */
  useEffect(() => { const el = chatLogRef.current; if (el) el.scrollTop = el.scrollHeight; }, [chat]);

  /* ── Quote rotation & carousel ── */
  const quotesNow = useMemo(() => [
    uiI18n.quote1 || QUOTES[0],
    uiI18n.quote2 || QUOTES[1],
    uiI18n.quote3 || QUOTES[2],
    uiI18n.quote4 || QUOTES[3],
    uiI18n.quote5 || QUOTES[4],
  ], [uiI18n]);

  useEffect(() => {
    setQuoteText(quotesNow[quoteIdx]);
  }, [quoteIdx, quotesNow]);

  useEffect(() => {
    setQuoteClass("fade-out");
    const t1 = window.setTimeout(() => {
      setQuoteIdx((prev) => (prev + 1) % quotesNow.length);
      setQuoteClass("fade-in");
      const t2 = window.setTimeout(() => setQuoteClass(""), 650);
    }, 300);
    return () => {
      clearTimeout(t1);
    };
  }, [activeHeroSlide, quotesNow.length]);

  const prevQuote = useCallback(() => {
    setQuoteClass("fade-out");
    window.setTimeout(() => {
      setQuoteIdx((prev) => (prev - 1 + quotesNow.length) % quotesNow.length);
      setQuoteClass("fade-in");
      window.setTimeout(() => setQuoteClass(""), 650);
    }, 300);
  }, [quotesNow.length]);

  const nextQuote = useCallback(() => {
    setQuoteClass("fade-out");
    window.setTimeout(() => {
      setQuoteIdx((prev) => (prev + 1) % quotesNow.length);
      setQuoteClass("fade-in");
      window.setTimeout(() => setQuoteClass(""), 650);
    }, 300);
  }, [quotesNow.length]);

  /* ── Lang re-search ── */
  useEffect(() => { if ((q || court) && (hits.length > 0 || resultsEmpty)) void runJudicialSearch(q, court, lang); }, [lang]);

  /* ── Hero mouse parallax ── */
  const onHeroMouseMove = useCallback((e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setHeroTilt({ x: dy * -8, y: dx * 8 });
  }, []);
  const onHeroMouseLeave = useCallback(() => setHeroTilt({ x: 0, y: 0 }), []);

  /* ── Data fetching ── */
  const appendChat = useCallback((who, text) => setChat((prev) => [...prev, { who, text }]), []);

  const CATEGORIES_TO_PREFETCH = [
    { q: "", cat: "Civil Dispute" },
    { q: "", cat: "Criminal Offence" },
    { q: "", cat: "PIL" },
    { q: "", cat: "Fundamental Rights" },
    { q: "", cat: "Right to Privacy" },
    { q: "", cat: "Taxation & GST" },
    { q: "", cat: "Insolvency & Bankruptcy" },
    { q: "", cat: "Arbitration & ADR" },
    { q: "", cat: "Matrimonial & Divorce" },
    { q: "", cat: "Succession & Wills" },
    { q: "", cat: "Service & Pension" },
    { q: "", cat: "Land Acquisition" },
    { q: "", cat: "Real Estate (RERA)" },
    { q: "", cat: "Cybercrime & IT Act" },
    { q: "", cat: "Case File / FIR" },
  ];

  const _fetchToCache = useCallback(async (qVal, courtVal, langVal) => {
    const cacheKey = `isi_search_cache_${qVal}|${courtVal}|${langVal}`;
    if (localStorage.getItem(cacheKey)) return;
    const url = `/api/innovation/judicial/search?q=${encodeURIComponent(qVal)}&court=${encodeURIComponent(courtVal)}&lang=${encodeURIComponent(langVal)}&limit=4`;
    try {
      const d = await apiGet(url);
      if (d && !d.detail) {
        localStorage.setItem(cacheKey, JSON.stringify(d));
        setSearchCache((prev) => ({ ...prev, [cacheKey]: d }));
      }
    } catch { /* silent */ }
  }, []);

  const runJudicialSearch = useCallback(async (qVal, courtVal, langVal) => {
    const cacheKey = `isi_search_cache_${qVal}|${courtVal}|${langVal}`;

    if (searchCache[cacheKey]) {
      const list = searchCache[cacheKey].results || [];
      setHits(list); setResultsEmpty(list.length === 0); return;
    }

    const local = localStorage.getItem(cacheKey);
    if (local) {
      try {
        const d = JSON.parse(local);
        const list = d.results || [];
        setHits(list); setResultsEmpty(list.length === 0);
        setSearchCache((prev) => ({ ...prev, [cacheKey]: d }));
        return;
      } catch { /* corrupt cache, fall through */ }
    }

    const url = `/api/innovation/judicial/search?q=${encodeURIComponent(qVal)}&court=${encodeURIComponent(courtVal)}&lang=${encodeURIComponent(langVal)}&limit=4`;
    try {
      const d = await apiGet(url);
      if (d?.detail) { setHits([]); setResultsEmpty(true); setResultsMessage("Error: " + d.detail); return; }
      const list = d.results || [];
      setHits(list); setResultsEmpty(list.length === 0);
      setResultsMessage("No results. Try different keywords (Act name / section / parties).");
      setSearchCache((prev) => ({ ...prev, [cacheKey]: d }));
      localStorage.setItem(cacheKey, JSON.stringify(d));
    } catch (err) {
      setHits([]); setResultsEmpty(true);
      setResultsMessage("Request Failed: " + err.message);
      console.error(err);
    }
  }, [searchCache]);

  const doSearch = useCallback(() => runJudicialSearch(q, court, lang), [q, court, lang, runJudicialSearch]);

  useEffect(() => {
    CATEGORIES_TO_PREFETCH.forEach(({ q: pq, cat }, i) => {
      setTimeout(() => _fetchToCache(pq, cat, "en"), i * 150);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadKanoonRecent = useCallback(async (langVal = "en") => {
    try {
      const d = await apiGet(`/api/innovation/judicial/search?q=${encodeURIComponent("recent judgments india")}&limit=8&lang=${langVal}`);
      const list = (d?.results || []).filter((x) => (x?.official_source || "").toLowerCase().includes("kanoon") || (x?.publication_url || "").includes("indiankanoon.org"));
      const seen = new Set(); const unique = [];
      const strip = (s) => (s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();
      for (const item of list) {
        const key = `${strip(item?.title)}|${(item?.date || "0000").split("-")[0]}`;
        if (seen.has(key)) continue; seen.add(key); unique.push(item); if (unique.length >= 6) break;
      }
      setKanoonRecent(unique);
    } catch { setKanoonRecent([]); }
  }, []);

  useEffect(() => { void loadKanoonRecent(lang); }, [lang, loadKanoonRecent]);

  const askAssistant = useCallback(async (forcedMessage) => {
    const msg = (forcedMessage ?? assistantMsg).trim();
    if (!msg) return;
    setAssistantMsg("");
    appendChat("user", msg);
    const res = await apiPost("/api/innovation/assistant/chat", { message: msg, lang });
    if (res == null) return;
    appendChat("bot", res.reply || JSON.stringify(res));
  }, [assistantMsg, lang, appendChat]);

  const voiceToText = useCallback(async () => {
    const token = localStorage.getItem("isi_token") || "";
    if (!token) { navigate("/signup"); return; }
    appendChat("bot", "Listening… (allow microphone if prompted)");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.start();
      await new Promise((r) => setTimeout(r, 3500));
      rec.stop();
      const blob = await new Promise((resolve) => { rec.onstop = () => resolve(new Blob(chunks, { type: "audio/webm" })); });
      stream.getTracks().forEach((t) => t.stop());
      const fd = new FormData();
      fd.append("audio", blob, "voice.webm");
      const r = await fetch("/api/innovation/voice-to-text", { method: "POST", headers: token ? { Authorization: `Bearer ${token}` } : {}, body: fd });
      const d = await r.json();
      const txt = (d.text || "").trim();
      if (!txt) { appendChat("bot", "No transcript returned."); return; }
      appendChat("user", `[dictation] ${txt}`);
      await askAssistant(txt);
    } catch (err) { appendChat("bot", "Error capturing voice: " + err.message); }
  }, [navigate, lang, appendChat, askAssistant]);

  const onWhoChipClick = useCallback((e) => {
    const token = localStorage.getItem("isi_token");
    if (!token) return;
    e.preventDefault();
    let u = {};
    try { u = JSON.parse(localStorage.getItem("isi_user") || "{}"); } catch { u = {}; }
    const name = (u?.name || u?.email || "Account").toString();
    const ok = window.confirm(`Logged in as: ${name}\n\nPress OK to logout.`);
    if (ok) { localStorage.removeItem("isi_token"); localStorage.removeItem("isi_user"); navigate("/signup"); }
  }, [navigate]);

  const openDocFromSearch = useCallback((doc) => {
    if (!doc?.id) return;
    try { sessionStorage.setItem(`isi_case_cache_${doc.id}`, JSON.stringify(doc)); } catch { }
    navigate(`/case?id=${encodeURIComponent(doc.id)}`);
  }, [navigate]);

  const openSource = useCallback((url) => { if (!url) return; window.open(url, "_blank", "noopener,noreferrer"); }, []);

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  const ui = useCallback(
    (key, fallback) => {
      const v = uiI18n?.[key];
      return (typeof v === "string" && v.length) ? v : (fallback ?? UI_EN_KEYS[key] ?? key);
    },
    [uiI18n],
  );

  const HEADLINE_SLIDES = useMemo(() => {
    const slide3Translations = {
      en: "Access judgments across 22 languages, powered by Bhashini ASR & Translation.",
      hi: "22 भाषाओं में निर्णय प्राप्त करें — भाषिणी ASR + अनुवाद द्वारा संचालित।",
      bn: "ইংরেজি, হিন্দি, ডোগরি, কাশ্মীরি, উর্দু, মারাঠি, বাংলা এবং পাঞ্জাবি সহ ২২টি ভাষায় রায় পান — ভাষिणी ASR + অনুবাদ দ্বারা চালিত।",
      te: "22 భాషలలో తీర్పులను పొందండి — భాషిణి ASR + అనువాదం ద్వారా.",
      mr: "२२ भाषांमध्ये निर्णय मिळवा — भाषिणी ASR + भाषांतर द्वारे.",
      ta: "22 மொழிகளில் தீர்ப்புகளைப் பெறுங்கள் — பாஷினி ASR + மொழிபெயர்ப்பு மூலம்.",
      gu: "22 ભાષાઓમાં ચુકાદાઓ મેળવો — ભાષિણી ASR + અનુવાદ દ્વારા.",
      kn: "22 ಭಾಷೆಗಳಲ್ಲಿ ತೀರ್ಪುಗಳನ್ನು ಪಡೆಯಿರಿ — ಭಾಷಿಣಿ ASR + ಅನುವಾದದ ಮೂಲಕ.",
      ml: "22 ഭാഷകളിൽ വിധികൾ നേടുക — ഭാഷിണി ASR + വിവർത്തനം വഴി.",
      pa: "ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ, ਡੋਗਰੀ, ਕਸ਼ਮੀਰੀ, ਉਰਦੂ, ਮਰਾਠੀ, ਬੰਗਾਲੀ ਅਤੇ ਪੰਜਾਬੀ ਸਮੇਤ 22 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਫੈਸਲੇ ਪ੍ਰਾਪਤ ਕਰੋ — ਭਾਸ਼ਿਣੀ ASR + ਅਨੁਵਾਦ ਦੁਆਰਾ।",
      or: "22 ଟି ଭାଷାରେ ରାୟ ପାଆନ୍ତୁ — ଭାଷིଣୀ ASR + ଅନୁବାଦ ଦ୍ୱାରା।",
      as: "ইংৰাজী, হিন্দী, ডোগ্ৰী, কাশ্মীৰী, উৰ্দু, মাৰাঠী, বঙালী আৰু পাঞ্জাবীসহ ২২টা ভাষাত ৰায় লাভ কৰক — ভাষিণী ASR + অনুবাদৰ দ্বাৰা।",
      ur: "22 زبانوں میں فیصلے حاصل کریں — بھاشینی ASR + ترجمہ کے ذریعے۔",
      ks: "22 زبانوں میں فیصلے حاصل کریں — بھاشینی ASR + ترجمہ کے ذریعے۔"
    };

    return [
      {
        id: "h1",
        text: ui("hdrTitle", t.hdrTitle),
        sizeClass: "headline-large",
      },
      {
        id: "h2",
        text: ui("featureDesc3", "Real-time conversational AI that summarises case law and explains legal concepts in plain language."),
        sizeClass: "headline-medium",
      },
      {
        id: "h3",
        text: slide3Translations[lang] || slide3Translations.en,
        sizeClass: "headline-medium",
      },
    ];
  }, [t.hdrTitle, ui, lang]);

  const localizedFeatures = useMemo(
    () =>
      FEATURES.map((f, i) => ({
        ...f,
        title: ui(`featureTitle${i + 1}`, f.title),
        desc: ui(`featureDesc${i + 1}`, f.desc),
      })),
    [ui],
  );
  const localizedStats = useMemo(
    () => STATS.map((s, i) => ({ ...s, label: ui(`stat${i + 1}`, s.label) })),
    [ui],
  );
  const localizedTestimonials = useMemo(
    () =>
      TESTIMONIALS.map((tm, i) => ({
        ...tm,
        quote: ui(`testimonialQuote${i + 1}`, tm.quote),
        role: ui(`testimonialRole${i + 1}`, tm.role),
      })),
    [ui],
  );

  const pickDisplayLang = useCallback((label) => {
    setSelectedLangDisplay(label);
    setLang(LABEL_TO_LANG[label] ?? "en");
    setLangOpen(false);
  }, []);

  useEffect(() => {
    const l = (lang || "en").toLowerCase();
    if (l === "en") {
      setUiI18n({});
      return;
    }
    const staticData = getTranslations(l);
    setUiI18n(staticData);
  }, [lang]);

  /* ═══════════════════════════════════════════════════════════
     INLINE STYLES — Dribbble Split Screen Design System
  ═══════════════════════════════════════════════════════════ */
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: #0f172a;
      color: #f8fafc;
      font-family: 'Space Grotesk', system-ui, sans-serif;
      font-weight: 400;
      min-height: 100vh;
      overflow-x: hidden;
    }

    .bjcc-shell {
      position: relative;
      z-index: 1;
      min-height: 100vh;
    }

    /* ═══════════════ SPLIT HERO & HEADER ═══════════════ */
    .split-hero-container {
      display: flex;
      min-height: 100vh;
      width: 100%;
      position: sticky;
      top: 0;
      z-index: 1;
      overflow: hidden;
    }

    .split-hero-container::after {
      content: "";
      position: absolute;
      top: 110px;
      left: 38%;
      width: 32px;
      height: 32px;
      background: radial-gradient(circle at 100% 100%, transparent 32px, #ffffff 32px);
      z-index: 30;
      pointer-events: none;
    }

    /* LEFT PANEL */
    .split-left {
      flex: 0 0 38%;
      background-color: #ffffff;
      color: #0f172a;
      padding: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      transition: background-color 0.3s ease, color 0.3s ease;
    }

    .split-left::after {
      content: "";
      position: absolute;
      top: 110px;
      right: 0;
      width: 10px;
      height: calc(100% - 110px);
      box-shadow: 25px 0 60px rgba(0,0,0,0.35);
      pointer-events: none;
      z-index: 10;
    }

    .split-left-content {
      padding: 11rem 3rem 4rem 4rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* RIGHT PANEL */
    .split-right {
      flex: 0 0 62%;
      background: linear-gradient(135deg, #000c24 0%, #0a1931 50%, #15305b 100%);
      color: #ffffff;
      padding: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 1;
      overflow: hidden;
      box-shadow: -10px 0 30px rgba(0,0,0,0.15);
    }

    /* HEADER LEFT */
    .header-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: absolute;
      top: 0;
      left: 0;
      width: calc(38% + 220px);
      height: 110px;
      padding: 0 3rem 0 4rem;
      background-color: #ffffff;
      z-index: 35;
      box-shadow: none;
      transition: background-color 0.3s ease;
      border-bottom-right-radius: 32px;
    }

    .header-left::after {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 220px;
      height: 100%;
      box-shadow: 25px 15px 50px rgba(0,0,0,0.25);
      pointer-events: none;
      z-index: -1;
      border-bottom-right-radius: 32px;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.5rem;
      color: #0f172a;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .brand-logo-icon {
      width: 42px;
      height: 42px;
      background: #0f172a;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transition: background 0.3s ease;
    }

    .brand-logo-icon img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: invert(1);
    }

    .nav-links-left {
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }

    .nav-links-left a {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: 1.18rem;
      letter-spacing: 0.02em;
      color: #ffffff !important;
      text-decoration: none;
      text-shadow: 
        -1.5px -1.5px 0 #000000, 
         1.5px -1.5px 0 #000000, 
        -1.5px  1.5px 0 #000000, 
         1.5px  1.5px 0 #000000, 
         0px    2px   5px rgba(0, 0, 0, 0.95) !important;
      transition: color 0.2s ease, transform 0.2s ease;
    }

    .nav-links-left a:hover {
      color: #1e3a8a;
      transform: translateY(-1px);
    }

    /* HEADER RIGHT */
    .header-right {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 2.5rem 5rem 0 250px;
      position: relative;
      z-index: 30;
      pointer-events: none;
    }
    .header-right * {
      pointer-events: auto;
    }

    .nav-links-right {
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }

    .nav-links-right a {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: 1.18rem;
      letter-spacing: 0.03em;
      color: #ffffff;
      text-decoration: none;
      text-shadow: 
        -1.5px -1.5px 0 #000000, 
         1.5px -1.5px 0 #000000, 
        -1.5px  1.5px 0 #000000, 
         1.5px  1.5px 0 #000000, 
         0px    2px   5px rgba(0, 0, 0, 0.95) !important;
      transition: color 0.2s ease, opacity 0.2s ease;
    }

    .nav-links-right a:hover {
      color: #ffffff;
      opacity: 1;
    }

    .header-tools {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    /* LANGUAGE DROPDOWN */
    .lang-picker-wrapper {
      position: relative;
    }

    .lang-picker-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.1rem;
      background: rgba(0, 0, 0, 0.75) !important;
      border: 2px solid #000000 !important;
      border-radius: 999px;
      color: #ffffff !important;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1.05rem;
      font-weight: 700;
      cursor: pointer;
      backdrop-filter: blur(10px);
      text-shadow: 
        -1.5px -1.5px 0 #000000, 
         1.5px -1.5px 0 #000000, 
        -1.5px  1.5px 0 #000000, 
         1.5px  1.5px 0 #000000, 
         0px    2px   4px rgba(0, 0, 0, 0.9) !important;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
      transition: all 0.2s ease;
    }

    .lang-picker-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .lang-dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 0.5rem;
      width: 280px;
      background: #1e293b;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 1rem;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
      max-height: 350px;
      overflow-y: auto;
      z-index: 1000;
      padding: 0.5rem 0;
    }

    .lang-dropdown-item {
      width: 100%;
      padding: 0.75rem 1.25rem;
      text-align: left;
      font-size: 0.95rem;
      font-family: 'Space Grotesk', sans-serif;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border: none;
      cursor: pointer;
      background: transparent;
      color: #f1f5f9;
      transition: background 0.2s;
    }

    .lang-dropdown-item:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    .lang-dropdown-item.active {
      background: #2563eb;
      color: #ffffff;
      font-weight: 600;
    }

    /* USER & THEME TOGGLE */
    .user-profile-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.2rem;
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      border: none;
      border-radius: 999px;
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
      transition: all 0.2s ease;
    }

    .user-profile-btn:hover {
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.5);
      transform: translateY(-1px);
    }

    .theme-toggle-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      cursor: pointer;
      backdrop-filter: blur(10px);
      transition: all 0.2s ease;
    }

    .theme-toggle-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: rotate(15deg);
    }

    /* ═══════════════ HERO LEFT CONTENT ═══════════════ */
    .hero-left-content {
      max-width: 650px;
      margin: auto 0;
      position: relative;
    }

    .hero-top-cluster {
      margin-bottom: 1.75rem;
      position: relative;
    }

    .cluster-row-1 {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 1rem;
    }

    .star-icon {
      font-size: 2.2rem;
      color: #94a3b8;
      animation: spin 20s linear infinite;
      display: inline-block;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .avatar-group {
      display: flex;
      align-items: center;
    }

    .avatar-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 3px solid #ffffff;
      background: #f1f5f9;
      box-shadow: 0 4px 10px rgba(0,0,0,0.08);
      margin-left: -12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      position: relative;
      transition: transform 0.2s ease;
    }

    .avatar-circle:first-child {
      margin-left: 0;
    }

    .avatar-circle:hover {
      transform: translateY(-4px);
      z-index: 10;
    }

    .watermark-04 {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 5.5rem;
      color: #e2e8f0;
      line-height: 0.8;
      margin-left: auto;
      user-select: none;
      transition: color 0.3s ease;
    }

    .pill-enjoy {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.6rem 1.4rem;
      background: #ffffff;
      border-radius: 8px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.9rem;
      font-weight: 800;
      color: #0f172a;
      border: 1px solid #cbd5e1;
      box-shadow: 0 4px 20px rgba(0,0,0,0.12);
      transition: all 0.3s ease;
    }

    .pill-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      animation: pulseDot 2s infinite;
    }

    @keyframes pulseDot {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.5); opacity: 0.6; }
    }

    .headline-wrapper {
      margin-bottom: 2.5rem;
      position: relative;
      width: 100%;
    }

    .headline-slide-item {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      opacity: 0;
      transform: translateY(15px);
      transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
    }

    .headline-slide-item.active {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
      position: relative;
    }

    .main-headline {
      font-family: 'Plus Jakarta Sans', 'Space Grotesk', sans-serif;
      color: #0f172a;
      position: relative;
      transition: color 0.3s ease;
      letter-spacing: -0.025em;
    }

    .headline-slide-item.headline-large .main-headline {
      font-size: clamp(2.2rem, 3.5vw, 3.5rem);
      line-height: 1.15;
      font-weight: 800;
      letter-spacing: -0.03em;
    }

    .headline-slide-item.headline-medium .main-headline {
      font-size: clamp(1.6rem, 2.6vw, 2.4rem);
      line-height: 1.25;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.02em;
    }

    .green-sticker {
      display: inline-block;
      background: #10b981;
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: clamp(1rem, 1.8vw, 1.8rem);
      padding: 0.3rem 1rem;
      border-radius: 0.5rem;
      transform: rotate(-6deg) translateY(-8px);
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
      margin-left: 0.75rem;
      letter-spacing: 0;
      transition: transform 0.2s ease;
    }

    .green-sticker:hover {
      transform: rotate(0deg) translateY(-4px);
    }

    .cta-row {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .btn-get-started {
      padding: 1.1rem 2.5rem;
      background: #2563eb;
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 700;
      font-size: 1.05rem;
      border-radius: 999px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
      transition: all 0.2s ease;
    }

    .btn-get-started:hover {
      background: #1d4ed8;
      box-shadow: 0 15px 35px rgba(37, 99, 235, 0.4);
      transform: translateY(-2px);
    }

    .btn-show-video {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      color: #0f172a;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 600;
      font-size: 1.05rem;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-show-video:hover {
      color: #2563eb;
      transform: translateY(-1px);
    }

    .play-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 2px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      color: #2563eb;
      background: #ffffff;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
      transition: all 0.2s ease;
    }

    .btn-show-video:hover .play-circle {
      border-color: #2563eb;
      background: #eff6ff;
      transform: scale(1.05);
    }

    .hero-description {
      font-size: 1.05rem;
      line-height: 1.65;
      color: #64748b;
      margin-bottom: 1.5rem;
      max-width: 580px;
      transition: color 0.3s ease;
    }

    .question-link-row {
      margin-bottom: 2rem;
    }

    .question-link {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.95rem;
      font-weight: 600;
      color: #10b981;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      transition: opacity 0.2s;
    }

    .question-link:hover {
      opacity: 0.8;
      text-decoration: underline;
    }

    /* ROTATING STAMP BADGE */
    .rotating-stamp-wrapper {
      position: absolute;
      bottom: 4rem;
      right: -75px;
      z-index: 40;
      pointer-events: none;
    }

    .rotating-stamp {
      width: 150px;
      height: 150px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stamp-svg {
      position: absolute;
      width: 100%;
      height: 100%;
      animation: spinStamp 15s linear infinite;
    }

    @keyframes spinStamp {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .stamp-text {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 11.5px;
      font-weight: 700;
      fill: #64748b;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    .stamp-center-icon {
      font-size: 2.2rem;
      background: #ffffff;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.15);
      border: 1px solid #e2e8f0;
      animation: levitateStamp 4s ease-in-out infinite alternate;
      pointer-events: auto;
      cursor: pointer;
    }

    @keyframes levitateStamp {
      0% { transform: translateY(0) rotate(0deg); }
      100% { transform: translateY(-6px) rotate(10deg); }
    }

    /* ═══════════════ HERO RIGHT CONTENT (ILLUSTRATION) ═══════════════ */
    .hero-right-content {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 5;
    }

    .illustration-container {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .illustration-bg-glow {
      display: none;
    }

    .main-illustration-card {
      width: 100%;
      height: 100%;
      background: transparent;
      border: none;
      box-shadow: none;
      padding: 0;
      position: absolute;
      top: 0; left: 0;
      z-index: 5;
      overflow: hidden;
      border-radius: 32px 0 0 32px;
    }

    .hero-slide-container {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
    }

    .hero-slide-item {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
    }

    .hero-slide-item.active {
      opacity: 1;
      pointer-events: auto;
    }

    .hero-slide-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      margin: 0;
      filter: none;
      animation: none;
      border-radius: 32px 0 0 32px;
    }

    /* FLOATING AI TRANSLATION CARDS */
    .floating-card-1 {
      position: absolute;
      top: 25%;
      left: 8%;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 1rem;
      padding: 1rem 1.25rem;
      backdrop-filter: blur(15px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
      z-index: 20;
      animation: floatCard1 6s ease-in-out infinite alternate;
    }

    @keyframes floatCard1 {
      0% { transform: translateY(0) rotate(-2deg); }
      100% { transform: translateY(-12px) rotate(1deg); }
    }

    .floating-card-2 {
      position: absolute;
      bottom: 25%;
      right: 12%;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 1rem;
      padding: 1rem 1.25rem;
      backdrop-filter: blur(15px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
      z-index: 20;
      animation: floatCard2 7s ease-in-out infinite alternate;
    }

    @keyframes floatCard2 {
      0% { transform: translateY(0) rotate(2deg); }
      100% { transform: translateY(12px) rotate(-1deg); }
    }

    .vertical-edge-text {
      position: absolute;
      right: 2.5rem;
      top: 50%;
      transform: translateY(-50%) rotate(90deg);
      transform-origin: right center;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.85rem;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: rgba(255,255,255,0.6);
      z-index: 20;
      pointer-events: none;
    }

    .card-title-mini {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.75rem;
      font-weight: 700;
      color: #38bdf8;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.4rem;
    }

    .card-text-mini {
      font-size: 0.95rem;
      font-weight: 600;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* CAROUSEL ARROWS ROW */
    .carousel-arrows-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      margin-top: auto;
      padding: 0 5rem 2.5rem 4rem;
      position: relative;
      z-index: 30;
      border-top: none;
      pointer-events: none;
    }
    .carousel-arrows-container * {
      pointer-events: auto;
    }

    .carousel-quote-box {
      max-width: 500px;
    }

    .carousel-label {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1.05rem;
      font-weight: 800;
      color: #ffffff !important;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 0.5rem;
      display: block;
      text-shadow:
        -1.5px -1.5px 0 #000,
         1.5px -1.5px 0 #000,
        -1.5px  1.5px 0 #000,
         1.5px  1.5px 0 #000,
        -2px 0px 0px #000,
         2px 0px 0px #000,
         0px -2px 0px #000,
         0px 2px 0px #000;
      -webkit-text-stroke: 0.8px #000000;
    }

    .carousel-quote-text {
      font-size: 1.35rem;
      font-weight: 700;
      font-style: italic;
      color: #ffffff !important;
      line-height: 1.4;
      transition: opacity 0.5s ease;
      text-shadow:
        -1.5px -1.5px 0 #000,
         1.5px -1.5px 0 #000,
        -1.5px  1.5px 0 #000,
         1.5px  1.5px 0 #000,
        -2px 0px 0px #000,
         2px 0px 0px #000,
         0px -2px 0px #000,
         0px 2px 0px #000;
      -webkit-text-stroke: 0.8px #000000;
    }

    .carousel-buttons {
      display: flex;
      gap: 0.75rem;
    }

    .carousel-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      cursor: pointer;
      backdrop-filter: blur(10px);
      transition: all 0.2s ease;
    }

    .carousel-btn:hover {
      background: rgba(255, 255, 255, 0.25);
      border-color: #ffffff;
      transform: scale(1.05);
    }

    /* ═══════════════ REST OF THE PAGE SECTIONS ═══════════════ */
    .ag-section {
      padding: 100px 24px;
      max-width: 1280px;
      margin: 0 auto;
      position: relative;
    }

    #about.ag-section {
      max-width: none !important;
      width: 100% !important;
      margin: -100vh 0 0 0 !important; /* Overlaps sticky viewport by 100vh to slide up over stationary Voice-First UX */
      border-radius: 0 !important;
      padding: 120px 24px 140px 24px !important;
      z-index: 20 !important;
      position: relative !important;
      background: #050b16 !important;
      overflow: hidden !important; /* Restored back to plain straight transition */
      /* Removed border-top and box-shadow to prevent straight horizontal cutoff lines */
    }

    #about.ag-section.page-up-animation {
      opacity: 0;
      transform: translateY(120px) scale(0.96);
      transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
    }

    #about.ag-section.page-up-animation.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    /* ═══════════════ 3D TESTIMONIALS DECK CAROUSEL ═══════════════ */
    .ag-testimonials-deck-container {
      position: relative;
      width: 100%;
      max-width: 980px;
      height: 480px;
      margin: 64px auto 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 1200px;
    }

    .ag-testimonial-deck-card {
      position: absolute;
      width: 100%;
      max-width: 720px;
      height: 360px;
      background: #000000 !important;
      backdrop-filter: blur(30px) !important;
      WebkitBackdropFilter: blur(30px) !important;
      border: 1px solid rgba(255, 255, 255, 0.4) !important;
      border-radius: 24px;
      padding: 44px 48px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.15);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: transform, opacity;
      cursor: pointer;
    }

    .ag-testimonial-deck-card.card-center {
      transform: translate3d(0, 0, 0) scale(1);
      opacity: 1;
      z-index: 10;
      pointer-events: auto;
      border: 2.5px solid #ffffff !important;
      box-shadow: 0 35px 80px rgba(255, 255, 255, 0.12), 0 20px 50px rgba(0, 0, 0, 0.9) !important;
    }

    .ag-testimonial-deck-card.card-right {
      transform: translate3d(32%, 0, -100px) scale(0.85);
      opacity: 0.65;
      z-index: 5;
      pointer-events: none;
    }

    .ag-testimonial-deck-card.card-left {
      transform: translate3d(-32%, 0, -100px) scale(0.85);
      opacity: 0.65;
      z-index: 5;
      pointer-events: none;
    }

    .ag-testimonial-text {
      color: #ffffff !important;
      font-size: 1.35rem !important;
      font-style: normal !important;
      line-height: 1.65;
      margin: 0;
      font-weight: 400;
    }

    .ag-testimonial-author {
      color: #ffffff !important;
      font-weight: 700;
      font-size: 1.25rem !important;
      margin-bottom: 4px;
    }

    .ag-testimonial-role {
      color: #cbd5e1 !important;
      font-size: 0.98rem !important;
    }

    .ag-section-label {
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #38bdf8;
      margin-bottom: 1rem;
    }

    .ag-section-title {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: clamp(1.8rem, 4vw, 3rem);
      letter-spacing: -1px;
      line-height: 1.2;
      color: #f8fafc;
      margin-bottom: 1.25rem;
    }

    .ag-section-sub {
      color: #94a3b8;
      font-size: 1.1rem;
      font-weight: 400;
      max-width: 600px;
      line-height: 1.7;
    }

    /* GLASS CARDS */
    .ag-glass-card {
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      padding: 32px;
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .ag-glass-card:hover {
      border-color: rgba(56, 189, 248, 0.4);
      box-shadow: 0 25px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
      transform: translateY(-4px);
    }

    /* FEATURES GRID */
    .ag-features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 32px;
      margin-top: 64px;
    }

    .ag-feature-icon {
      font-size: 2.5rem;
      margin-bottom: 20px;
      display: inline-block;
      padding: 12px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .ag-feature-title {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 1.3rem;
      color: #ffffff;
      margin-bottom: 12px;
      letter-spacing: -0.5px;
    }

    .ag-feature-desc {
      color: #94a3b8;
      font-size: 0.95rem;
      line-height: 1.7;
    }

    /* SEARCH SECTION */
    .ag-search-panel {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .ag-search-box {
      display: grid;
      grid-template-columns: 2fr 1fr auto;
      gap: 20px;
      align-items: flex-end;
    }

    .ag-field-label {
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #94a3b8;
      margin-bottom: 8px;
      display: block;
    }

    .ag-input, .ag-select {
      width: 100%;
      padding: 16px 20px;
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: rgba(0, 0, 0, 0.2);
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1rem;
      outline: none;
      transition: all 0.2s ease;
    }

    .ag-input:focus, .ag-select:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.15);
      background: rgba(0, 0, 0, 0.3);
    }

    .ag-select option { background: #0f172a; color: #ffffff; }

    .ag-search-actions {
      display: flex;
      gap: 12px;
    }

    /* RESULTS LIST */
    .ag-results-list { display: flex; flex-direction: column; gap: 16px; margin-top: 20px; }
    .ag-result-item {
      padding: 24px;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.02);
      transition: all 0.2s ease;
    }

    .ag-result-item:hover {
      border-color: #38bdf8;
      transform: translateY(-3px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.4);
      background: rgba(255, 255, 255, 0.04);
    }

    .ag-result-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.15rem; color: #ffffff; margin-bottom: 8px; }
    .ag-result-summary { font-size: 0.95rem; color: #94a3b8; line-height: 1.6; margin-bottom: 12px; }
    .ag-result-meta { font-size: 0.8rem; color: #64748b; margin-bottom: 16px; font-weight: 500; }
    .ag-result-actions { display: flex; gap: 12px; flex-wrap: wrap; }

    .ag-btn-sm {
      padding: 10px 20px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #e2e8f0;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .ag-btn-sm:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: #ffffff;
      color: #ffffff;
      transform: translateY(-1px);
    }

    .ag-btn-sm.accent {
      background: #2563eb;
      border-color: #2563eb;
      color: #ffffff;
    }

    .ag-btn-sm.accent:hover {
      background: #1d4ed8;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
    }

    /* TESTIMONIALS */
    .ag-testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 32px;
      margin-top: 64px;
    }

    .ag-quote-mark {
      font-family: 'Syne', sans-serif;
      font-size: 4.5rem;
      color: #38bdf8;
      line-height: 0.6;
      margin-bottom: 16px;
      display: block;
      opacity: 0.5;
    }

    .ag-testimonial-text {
      font-size: 1rem;
      color: #e2e8f0;
      line-height: 1.7;
      margin-bottom: 24px;
      font-style: italic;
    }

    .ag-testimonial-author { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; color: #ffffff; }
    .ag-testimonial-role { font-size: 0.85rem; color: #64748b; margin-top: 4px; }

    /* TAB NAV */
    .ag-tab-nav {
      display: flex;
      gap: 8px;
      padding: 6px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      margin-bottom: 32px;
      width: fit-content;
    }

    .ag-tab {
      padding: 12px 24px;
      border-radius: 12px;
      border: none;
      background: none;
      color: #94a3b8;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .ag-tab:hover {
      color: #ffffff;
    }

    .ag-tab.active {
      background: #2563eb;
      color: #ffffff;
      box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
    }

    /* FOOTER */
    .ag-footer {
      text-align: center;
      padding: 64px 24px 48px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      max-width: 1280px;
      margin: 0 auto;
    }

    .ag-footer-logo {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.5rem;
      color: #ffffff;
      margin-bottom: 16px;
    }

    .ag-footer-sub {
      color: #64748b;
      font-size: 0.95rem;
      line-height: 1.7;
      margin-bottom: 32px;
    }

    .ag-footer-links {
      display: flex;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
    }

    .ag-footer-link {
      color: #94a3b8;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.2s;
    }

    .ag-footer-link:hover { color: #ffffff; }

    /* ═══════════════ LIGHT / DARK THEME HANDLING ═══════════════ */
    [data-theme="light"] body {
      background-color: #f8fafc;
      color: #0f172a;
    }

    [data-theme="light"] .split-left {
      background-color: #ffffff;
      color: #0f172a;
    }

    [data-theme="light"] .watermark-01 {
      color: #f1f5f9;
    }

    [data-theme="light"] .pill-enjoy {
      background: #f8fafc;
      border-color: #e2e8f0;
      color: #1e293b;
    }

    [data-theme="light"] .main-headline {
      color: #0f172a;
    }

    [data-theme="light"] .hero-description {
      color: #475569;
    }

    [data-theme="light"] .ag-section-title {
      color: #0f172a;
    }

    [data-theme="light"] .ag-section-sub {
      color: #64748b;
    }

    [data-theme="light"] .ag-glass-card {
      background: rgba(255, 255, 255, 0.7);
      border-color: rgba(0, 0, 0, 0.1);
      box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    }

    [data-theme="light"] .ag-glass-card:hover {
      border-color: rgba(37, 99, 235, 0.3);
      box-shadow: 0 20px 50px rgba(0,0,0,0.1);
    }

    [data-theme="light"] .ag-feature-title,
    [data-theme="light"] .ag-result-title,
    [data-theme="light"] .ag-testimonial-author {
      color: #0f172a;
    }

    [data-theme="light"] .ag-feature-desc,
    [data-theme="light"] .ag-result-summary,
    [data-theme="light"] .ag-testimonial-text {
      color: #475569;
    }

    [data-theme="light"] .ag-field-label {
      color: #64748b;
    }

    [data-theme="light"] .ag-input,
    [data-theme="light"] .ag-select {
      background: #ffffff;
      border-color: rgba(0, 0, 0, 0.15);
      color: #0f172a;
    }

    [data-theme="light"] .ag-input:focus,
    [data-theme="light"] .ag-select:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.15);
    }

    [data-theme="light"] .ag-select option {
      background: #ffffff;
      color: #0f172a;
    }

    [data-theme="light"] .ag-btn-sm {
      background: rgba(0, 0, 0, 0.05);
      border-color: rgba(0, 0, 0, 0.1);
      color: #1e293b;
    }

    [data-theme="light"] .ag-btn-sm:hover {
      background: rgba(0, 0, 0, 0.1);
      border-color: rgba(0, 0, 0, 0.2);
      color: #0f172a;
    }

    [data-theme="light"] .ag-tab-nav {
      background: rgba(0, 0, 0, 0.05);
      border-color: rgba(0, 0, 0, 0.08);
    }

    [data-theme="light"] .ag-tab {
      color: #64748b;
    }

    [data-theme="light"] .ag-tab:hover {
      color: #0f172a;
    }

    [data-theme="light"] .ag-tab.active {
      background: #2563eb;
      color: #ffffff;
    }

    [data-theme="light"] .ag-footer {
      border-top-color: rgba(0, 0, 0, 0.1);
    }

    [data-theme="light"] .ag-footer-logo {
      color: #0f172a;
    }

    [data-theme="light"] .ag-footer-sub,
    [data-theme="light"] .ag-footer-link {
      color: #64748b;
    }

    [data-theme="light"] .ag-footer-link:hover {
      color: #0f172a;
    }

    /* ═══════════════ DARK THEME SPECIFIC OVERRIDES ═══════════════ */
    [data-theme="dark"] .split-left {
      background-color: #0f172a;
      color: #f8fafc;
    }

    [data-theme="dark"] .brand-logo {
      color: #f8fafc;
    }

    [data-theme="dark"] .brand-logo-icon {
      background: #f8fafc;
    }

    [data-theme="dark"] .brand-logo-icon img {
      filter: invert(0);
    }

    [data-theme="dark"] .nav-links-left a {
      color: #0f172a;
    }

    [data-theme="dark"] .nav-links-left a:hover {
      color: #1e3a8a;
    }

    [data-theme="dark"] .watermark-01 {
      color: #1e293b;
    }

    [data-theme="dark"] .pill-enjoy {
      background: #1e293b;
      border-color: #334155;
      color: #f8fafc;
    }

    [data-theme="dark"] .main-headline {
      color: #f8fafc;
    }

    [data-theme="dark"] .btn-show-video {
      color: #f8fafc;
    }

    [data-theme="dark"] .btn-show-video:hover {
      color: #38bdf8;
    }

    [data-theme="dark"] .play-circle {
      border-color: #334155;
      background: #1e293b;
      color: #38bdf8;
    }

    [data-theme="dark"] .btn-show-video:hover .play-circle {
      border-color: #38bdf8;
      background: #0f172a;
    }

    [data-theme="dark"] .hero-description {
      color: #94a3b8;
    }

    [data-theme="dark"] .stamp-text {
      fill: #94a3b8;
    }

    [data-theme="dark"] .stamp-center-icon {
      background: #1e293b;
      border-color: #334155;
    }

    /* ═══════════════ WHY BJCC — CURTAIN SCROLL ═══════════════ */
    .why-bjcc-curtain {
      background: transparent;
      color: #0a0a0a;
      position: relative;
      z-index: 10;
    }

    /* Keep features panels white with original styles */
    .why-curtain-panel {
      position: sticky;
      top: 0;
      min-height: 100vh;
      height: 100vh;
      display: flex;
      align-items: center;
      box-sizing: border-box;
      padding: clamp(48px, 8vh, 96px) clamp(24px, 5vw, 72px);
      background: #ffffff;
      z-index: 1;
    }

    /* Apply premium dark background and animated particle SVG ONLY to the intro panel */
    .why-curtain-panel--intro {
      z-index: 1;
      background: #0d0d10 !important; /* Premium rich dark slate/charcoal */
      color: #f1f5f9 !important;
      position: sticky;
      top: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: clamp(64px, 10vh, 120px) clamp(24px, 6vw, 96px);
    }

    /* Ambient Glowing Orbs in Intro Panel */
    .why-curtain-wave {
      position: relative;
      width: 100%;
      height: clamp(60px, 12vw, 160px);
      overflow: hidden;
      line-height: 0;
      z-index: 10;
      pointer-events: none;
      margin-bottom: -1px;
      background: transparent;
    }
    .why-curtain-wave svg {
      position: absolute;
      bottom: 0;
      left: 0;
      display: block;
      width: calc(100% + 1.3px);
      height: 100%;
      transform: rotate(180deg);
    }
    .why-curtain-wave .shape-fill {
      fill: #0d0d10;
    }

    .why-curtain-glow-1 {
      position: absolute;
      top: -10%;
      right: -5%;
      width: clamp(300px, 45vw, 600px);
      height: clamp(300px, 45vw, 600px);
      background: radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%); /* Soft ambient blue glow */
      pointer-events: none;
      z-index: 1;
      animation: floatGlow1Why 15s ease-in-out infinite alternate; /* Slower but clearly visible float */
    }

    .why-curtain-glow-2 {
      position: absolute;
      bottom: -15%;
      left: 10%;
      width: clamp(250px, 35vw, 500px);
      height: clamp(250px, 35vw, 500px);
      background: radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%); /* Soft ambient purple glow */
      pointer-events: none;
      z-index: 1;
      animation: floatGlow2Why 20s ease-in-out infinite alternate; /* Slower but clearly visible float */
    }

    @keyframes floatGlow1Why {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(80px, 40px) scale(1.1); }
    }

    @keyframes floatGlow2Why {
      0% { transform: translate(0, 0) scale(1.1); }
      100% { transform: translate(-70px, -60px) scale(0.9); }
    }

    /* Contain the live animated SVG strictly inside the intro panel */
    .why-curtain-panel--intro::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: url('https://cdn.svgator.com/images/2022/06/use-svg-as-background-image-particle-strokes.svg');
      background-size: cover;
      background-position: center top;
      background-repeat: no-repeat;
      opacity: 0.08; /* Reduced particle opacity from 0.45 to 0.08 for "less" intensity */
      z-index: 0;
      pointer-events: none;
    }

    .why-curtain-panel--intro .why-curtain-inner {
      text-align: left;
      margin: 0;
      width: 100%;
      max-width: 1250px;
      position: relative;
      z-index: 2;
      padding-left: clamp(8px, 1.5vw, 36px);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: clamp(1rem, 2.5vh, 2rem);
    }

    .why-curtain-panel--intro .why-curtain-label {
      margin: 0;
      margin-top: -5.5rem; /* Shift significantly upwards */
      font-family: 'Inter', sans-serif;
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      font-weight: 800;
      letter-spacing: normal;
      line-height: 1.2;
      color: #ffffff !important; /* White color */
      text-transform: uppercase;
      cursor: default;
      display: inline-block;
      will-change: transform;
      animation: sequentialWaterFloat 9s ease-in-out infinite; /* Shared wave duration */
      animation-delay: 0s; /* First in sequence */
      transition: filter 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .why-curtain-panel--intro .why-curtain-label:hover {
      animation-play-state: paused; /* Pause sequence on hover to focus on manual hover tilt */
      transform: translateY(-14px) rotate(0.8deg) translateX(4px);
      filter: drop-shadow(0 8px 16px rgba(56, 189, 248, 0.25));
    }

    .why-curtain-panel--intro .why-curtain-title {
      font-family: 'Inter', sans-serif;
      font-weight: 800;
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      letter-spacing: normal;
      line-height: 1.2;
      color: #f8fafc !important;
      margin: 0;
      text-align: left;
      cursor: default;
      display: inline-block;
      will-change: transform;
      animation: sequentialWaterFloat 9s ease-in-out infinite; /* Shared wave duration */
      animation-delay: 2s; /* Second in sequence (2s offset) */
      transition: filter 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .why-curtain-panel--intro .why-curtain-title:hover {
      animation-play-state: paused;
      transform: translateY(-16px) rotate(-0.8deg) translateX(-4px);
      filter: drop-shadow(0 8px 16px rgba(255, 255, 255, 0.2));
    }

    .why-curtain-panel--intro .why-curtain-sub {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(1.05rem, 1.8vw, 1.35rem);
      line-height: 1.75;
      color: #94a3b8 !important;
      max-width: 820px;
      text-align: justify;
      font-weight: 400;
      margin: 0;
      margin-top: clamp(0.5rem, 1.5vh, 1rem);
      cursor: default;
      display: inline-block;
      will-change: transform;
      animation: sequentialWaterFloat 9s ease-in-out infinite; /* Shared wave duration */
      animation-delay: 4s; /* Third in sequence (4s offset) */
      transition: color 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .why-curtain-panel--intro .why-curtain-sub:hover {
      animation-play-state: paused;
      transform: translateY(-10px) rotate(0.4deg) translateX(2px);
      color: #cbd5e1 !important;
    }

    /* ── Shared Sequential Water Float Keyframe ── */
    @keyframes sequentialWaterFloat {
      0% { transform: translateY(0px) rotate(0deg) translateX(0px); }
      33% { transform: translateY(-8px) rotate(0.6deg) translateX(3px); }
      66% { transform: translateY(4px) rotate(-0.4deg) translateX(-2px); }
      100% { transform: translateY(0px) rotate(0deg) translateX(0px); }
    }

    .why-curtain-panel--intro .why-curtain-sub strong {
      color: #38bdf8;
      font-weight: 600;
    }

    /* ═══════════════ WHY BJCC — 3D SCROLL-PINNED CAROUSEL ═══════════════ */
    .features-curtain-wave {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: clamp(60px, 12vw, 160px);
      overflow: hidden;
      line-height: 0;
      transform: translateY(-99%);
      z-index: 20;
      pointer-events: none;
    }
    .features-curtain-wave svg {
      position: relative;
      display: block;
      width: calc(100% + 1.3px);
      height: 100%;
      transform: rotate(180deg);
    }
    .features-curtain-wave .shape-fill {
      fill: #181717;
    }

    .why-bjcc-3d-track {
      background: transparent;
      position: relative;
      height: 420vh;
      z-index: 10;
    }

    .features-sticky-viewport {
      position: sticky;
      top: 0;
      height: 100vh;
      width: 100%;
      overflow: hidden;
      background: #181717;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.8s ease-in-out; /* Smoothly transitions background color between features */
    }

    /* Ikjunim floating triangle particles canvas */
    .features-triangle-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    /* Ambient background glowing orbs */
    .features-ambient-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(140px);
      opacity: 0.15;
      pointer-events: none;
      z-index: 1;
    }

    .features-glow-1 {
      width: 450px;
      height: 450px;
      background: radial-gradient(circle, #2563eb, transparent 70%);
      top: -10%;
      left: 10%;
      animation: floatGlow1 20s ease-in-out infinite alternate;
    }

    .features-glow-2 {
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, #7c3aed, transparent 70%);
      bottom: -10%;
      right: 10%;
      animation: floatGlow2 25s ease-in-out infinite alternate;
    }

    @keyframes floatGlow1 {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(50px, 30px) scale(1.1); }
    }

    @keyframes floatGlow2 {
      0% { transform: translate(0, 0) scale(1.1); }
      100% { transform: translate(-40px, -50px) scale(0.9); }
    }

    /* Circular Floating Text Background */
    .features-circular-bg {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      z-index: 0;
      pointer-events: none;
      user-select: none;
    }

    .features-circular-bg .char-container {
      position: absolute;
      left: 0;
      top: 0;
    }
    
    .features-circular-bg .char {
      display: inline-block;
      font-family: 'Space Grotesk', monospace;
      font-weight: 500;
      animation: gentleFloat 4s ease-in-out infinite alternate;
    }

    @keyframes gentleFloat {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-10px); }
    }
    @keyframes phoneTiltFloat {
      0% { transform: translateY(0px) rotate(2deg); }
      50% { transform: translateY(-8px) rotate(-2deg); }
      100% { transform: translateY(0px) rotate(2deg); }
    }

    .features-split-layout {
      display: flex;
      width: 100%;
      max-width: 1280px;
      height: 100%;
      padding: 0 48px;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      gap: 40px;
    }

    /* LEFT COLUMN: Sticky dynamic typography */
    @keyframes fadeInSlide {
      from {
        opacity: 0;
        transform: translateY(15px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .features-left-typography {
      flex: 0 0 42%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      z-index: 10;
      animation: fadeInSlide 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .features-badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 999px;
      color: #38bdf8;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }

    .features-main-title {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: clamp(2rem, 3.5vw, 3.2rem);
      letter-spacing: -0.04em;
      line-height: 1.1;
      color: #ffffff;
      margin-bottom: 1.5rem;
    }

    .features-sub-description {
      font-size: 1.05rem;
      line-height: 1.7;
      color: #94a3b8;
      max-width: 480px;
      margin-bottom: 2.5rem;
    }

    .features-step-indicator-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }

    .features-step-indicator-item {
      display: flex;
      align-items: center;
      gap: 16px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 8px;
      width: fit-content;
      text-align: left;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .step-indicator-number {
      font-family: 'Syne', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #475569;
      transition: color 0.3s;
    }

    .step-indicator-label {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.95rem;
      font-weight: 600;
      color: #64748b;
      transition: color 0.3s, transform 0.3s;
    }

    .features-step-indicator-item:hover .step-indicator-label {
      color: #ffffff;
      transform: translateX(4px);
    }

    .features-step-indicator-item.active {
      background: rgba(37, 99, 235, 0.1);
      border-left: 3px solid #2563eb;
      padding-left: 16px;
    }

    .features-step-indicator-item.active .step-indicator-number {
      color: #38bdf8;
    }

    .features-step-indicator-item.active .step-indicator-label {
      color: #ffffff;
      font-weight: 700;
    }

    /* RIGHT COLUMN REMOVED — Ikjunim full-viewport 3D */

    .features-3d-scene-container {
      perspective: 1400px;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      inset: 0;
    }

    /* Hide plexus canvas — not needed in full-viewport mode */
    .features-plexus-canvas {
      display: none;
    }

    .features-3d-ring {
      width: 580px;
      height: 360px;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Ikjunim-style cards: just pure text in 3D space, no box */
    .features-3d-card {
      --translate-z: 620px;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: transparent;
      border: none;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      transform-style: preserve-3d;
      backface-visibility: hidden;
      opacity: 0.22;
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
      gap: 10px;
      padding: 0 24px;
    }

    .features-3d-card.active {
      opacity: 1;
    }

    .features-3d-card:not(.active):hover {
      opacity: 0.4;
    }

    /* Glow border not used in full-viewport mode */
    .features-card-glow-border { display: none; }

    .features-card-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .features-card-number {
      font-family: 'Space Grotesk', monospace;
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      color: #ffffff !important; /* Pure White color */
      opacity: 0.85;
      text-transform: uppercase;
    }

    /* HUGE Ikjunim-style title — Now premium, smooth, and geometric */
    .features-card-title {
      font-family: 'Space Grotesk', 'Inter', system-ui, sans-serif;
      font-weight: 800;
      font-size: clamp(2.2rem, 5vw, 4.2rem); /* Large and impactful */
      line-height: 1.05;
      letter-spacing: -0.03em;
      color: #ffffff !important; /* Pure white color */
      margin: 0;
      text-transform: capitalize;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.4); /* Smooths edges and adds depth */
      transition: font-size 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), text-shadow 0.6s ease;
    }

    .features-3d-card:not(.active) .features-card-title {
      color: rgba(255, 255, 255, 0.25) !important; /* Semi-transparent white for depth */
      font-size: clamp(1.4rem, 3vw, 2.2rem); /* Smaller inactive title */
      text-shadow: none;
    }

    /* Description shown centered directly below title inside active card — styled in HD high contrast silver */
    .features-card-desc {
      display: block;
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(0.85rem, 1.35vw, 1.1rem);
      line-height: 1.7;
      color: #e2e8f0 !important; /* High contrast HD silver white */
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5); /* Boosts readability and text HD feel */
      max-width: 540px;
      text-align: center;
      margin: 16px auto 0 auto;
      opacity: 0;
      transform: translateY(12px);
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    }

    .features-3d-card.active .features-card-desc {
      opacity: 1;
      transform: translateY(0);
    }

    /* Feature badge top-center */
    .features-ikjunim-badge {
      position: absolute;
      top: 40px;
      left: 50%;
      transform: translateX(-50%);
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 1rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 999px;
      color: #38bdf8;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      z-index: 10;
      animation: fadeInSlide 0.4s forwards;
    }

    .pill-dot {
      width: 6px;
      height: 6px;
      background: #38bdf8;
      border-radius: 50%;
      box-shadow: 0 0 6px #38bdf8;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    /* Side Arrow Navigation */
    .features-nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      cursor: pointer;
      z-index: 20;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .features-nav-arrow:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
      border-color: #38bdf8;
      color: #38bdf8;
      transform: translateY(-50%) scale(1.05);
    }

    .features-nav-arrow:disabled {
      opacity: 0.25;
      cursor: not-allowed;
    }

    .arrow-prev {
      left: -20px;
    }

    .arrow-next {
      right: -20px;
    }

    /* Bottom Dots Indicator */
    .features-indicator-dots {
      position: absolute;
      bottom: 20px;
      display: flex;
      gap: 10px;
      z-index: 20;
    }

    .features-dot {
      width: 24px;
      height: 5px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.15);
      border: none;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .features-dot.active {
      background: #38bdf8;
      width: 48px;
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
    }

    /* Ikjunim charcoal background locked across all themes */
    [data-theme="dark"] .why-bjcc-3d-track,
    [data-theme="light"] .why-bjcc-3d-track {
      background: #181717 !important;
    }

    /* CSS Custom Variable mapping and overrides for card translation responsiveness */
    @media (max-width: 1024px) {
      .features-split-layout {
        flex-direction: column;
        justify-content: center;
        padding: 60px 24px;
        gap: 60px;
      }

      .why-bjcc-3d-track {
        height: auto;
      }

      .features-sticky-viewport {
        position: relative;
        height: auto;
        min-height: 100vh;
        padding: 80px 0;
      }

      .features-left-typography {
        flex: 1 1 auto;
        align-items: center;
        text-align: center;
      }

      .features-sub-description {
        max-width: 100%;
      }

      .features-step-indicator-list {
        display: none;
      }

      .features-right-scene {
        flex: 1 1 auto;
        width: 100%;
      }

      .features-3d-scene-container {
        height: 440px;
      }

      .features-plexus-canvas {
        width: 340px;
        height: 340px;
      }

      .features-3d-ring {
        width: 280px;
        height: 220px;
      }

      .features-3d-card {
        --translate-z: 210px !important;
        padding: 24px;
      }
    }

    /* ═══════════════ SCROLL FADE-IN ANIMATIONS ═══════════════ */
    .scroll-fade-in {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .scroll-fade-in.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .scroll-fade-in.delay-1 { transition-delay: 0.1s; }
    .scroll-fade-in.delay-2 { transition-delay: 0.2s; }
    .scroll-fade-in.delay-3 { transition-delay: 0.3s; }
    .scroll-fade-in.delay-4 { transition-delay: 0.4s; }

    /* RESPONSIVE BREAKPOINTS */
    @media (max-width: 1024px) {
      .split-hero-container {
        flex-direction: column;
      }
      .split-left, .split-right {
        flex: 1 1 auto;
        width: 100%;
        padding: 2.5rem 2rem;
      }
      .header-left, .header-right {
        margin-bottom: 2.5rem;
      }
      .watermark-01 {
        display: none;
      }
      .rotating-stamp-wrapper {
        display: none;
      }
      .ag-search-box {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }

    /* Vertical Navigation Dots */
    .vertical-dots-nav {
      position: fixed;
      right: clamp(12px, 3vw, 24px);
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 18px;
      z-index: 100;
    }
    .vertical-dots-nav .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.4);
      background: transparent;
      transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
      cursor: pointer;
      text-decoration: none;
    }
    .vertical-dots-nav .dot:hover {
      border-color: #ffffff;
      background: rgba(255, 255, 255, 0.2);
      transform: scale(1.2);
    }
    .vertical-dots-nav .dot.active {
      background: #ffffff;
      border-color: #ffffff;
      box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
      transform: scale(1.2);
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="bjcc-shell" id="top">
        {/* Vertical Scroll Dots */}
        <div className="vertical-dots-nav">
          <a href="#top" className={`dot ${activeSection === 'top' ? 'active' : ''}`} aria-label="Hero" onClick={(e) => { e.preventDefault(); document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }); }} />
          <a href="#why-bjcc-intro" className={`dot ${activeSection === 'why-bjcc-intro' ? 'active' : ''}`} aria-label="Why BJCC" onClick={(e) => { e.preventDefault(); document.getElementById('why-bjcc-intro')?.scrollIntoView({ behavior: 'smooth' }); }} />
          <a href="#features-3d" className={`dot ${activeSection === 'features-3d' ? 'active' : ''}`} aria-label="Features 3D Track" onClick={(e) => { e.preventDefault(); document.getElementById('features-3d')?.scrollIntoView({ behavior: 'smooth' }); }} />
          <a href="#about" className={`dot ${activeSection === 'about' ? 'active' : ''}`} aria-label="Impact Stories" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} />
        </div>

        {/* ═══════════════ SPLIT HERO & HEADER ═══════════════ */}
        <div className="split-hero-container">
          {/* Header Left - Positioned at split-hero-container level to prevent subpixel seams */}
          <header className="header-left">
            <a href="#top" className="brand-logo" onClick={onWhoChipClick} style={{
              textTransform: "uppercase",
              fontSize: "1.28rem",
              fontWeight: "800",
              color: "#ffffff",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              textShadow: "-1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000, 0px 2px 5px rgba(0, 0, 0, 0.95)"
            }}>
              <span>HI, {whoChip}</span>
            </a>
            <nav className="nav-links-left" aria-label="Primary navigation left">
              <a href="#features">{ui("navExplore")}</a>
              <a href="#features">{ui("navFeatures")}</a>
              <Link to="/search">{ui("navSearch")}</Link>
            </nav>
          </header>

          {/* LEFT PANEL */}
          <div className="split-left">

            {/* Split Left Content */}
            <div className="split-left-content">
              {/* Hero Left Content */}
              <div className="hero-left-content">
                <div className="hero-top-cluster">
                  <div className="cluster-row-1">
                    <span className="star-icon">✦</span>
                    <div className="avatar-group">
                      <div className="avatar-circle" style={{ padding: 4 }}>
                        <img src="/ashoka-emblem.png" alt="emblem" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                      </div>
                      <div className="avatar-circle">⚖️</div>
                      <div className="avatar-circle">🇮🇳</div>
                    </div>
                  </div>
                  <div className="pill-enjoy">
                    <span className="pill-dot"></span>
                    <span>{ui("badgePoweredBy")}</span>
                  </div>
                </div>

                <div className="headline-wrapper">
                  {HEADLINE_SLIDES.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`headline-slide-item ${item.sizeClass}${idx === activeHeadlineSlide ? " active" : ""}`}
                    >
                      <h1 className="main-headline">
                        {item.text}
                      </h1>
                    </div>
                  ))}
                </div>

                <div className="cta-row">
                  <Link to="/search" className="btn-get-started" id="hero-cta-search">
                    {ui("heroCtaSearch")} ➔
                  </Link>
                </div>

                <p className="hero-description">{ui("hdrSub", t.hdrSub)}</p>

                <div className="question-link-row">
                  <Link to="/search" className="question-link">
                    <span>•</span> Ask AI Legal Assistant
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="split-right">
            {/* Header Right */}
            <header className="header-right">
              <nav className="nav-links-right" aria-label="Primary navigation right">
                <a href="#about">{ui("navAbout")}</a>
                <a href="#features">FAQ</a>
              </nav>

              <div className="header-tools">
                {/* Language Picker Dropdown */}
                <div ref={langWrapRef} className="lang-picker-wrapper">
                  <button
                    type="button"
                    className="lang-picker-btn"
                    onClick={() => setLangOpen(!langOpen)}
                    aria-expanded={langOpen}
                    aria-haspopup="listbox"
                  >
                    <span>🌐 {selectedLangDisplay}</span>
                    <span style={{ transform: langOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", fontSize: "0.75rem" }}>▼</span>
                  </button>
                  {langOpen && (
                    <div className="lang-dropdown-menu" role="listbox">
                      {BJCC_LANGUAGES.map((label) => (
                        <button
                          type="button"
                          key={label}
                          className={`lang-dropdown-item${selectedLangDisplay === label ? " active" : ""}`}
                          onClick={() => pickDisplayLang(label)}
                          role="option"
                          aria-selected={selectedLangDisplay === label}
                        >
                          <span>{selectedLangDisplay === label ? "🌐" : "　"}</span>
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* User Account / Sign In */}
                {whoChip === "Account" ? (
                  <Link to="/login" className="user-profile-btn">
                    {ui("navSignIn")}
                  </Link>
                ) : (
                  <button type="button" className="user-profile-btn" onClick={onWhoChipClick}>
                    👤 {whoChip}
                  </button>
                )}
              </div>
            </header>

            {/* Hero Right Content (Illustration composition) */}
            <div className="hero-right-content" ref={heroRef}>
              <div className="illustration-container">
                <div className="illustration-bg-glow"></div>

                {/* Main Central Card */}
                <div className="main-illustration-card">
                  <div className="hero-slide-container">
                    {HERO_SLIDES.map((slide, idx) => (
                      <div key={slide.id} className={`hero-slide-item${idx === activeHeroSlide ? " active" : ""}`}>
                        <img src={slide.img} alt={slide.title} className="hero-slide-img" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Carousel Arrows */}
            <div className="carousel-arrows-container">
              <div className="carousel-quote-box">
                <span className="carousel-label">
                  {(() => {
                    const quoteLabelTranslations = {
                      en: "Quote of the day",
                      hi: "आज का विचार",
                      bn: "আজকের উক্তি",
                      te: "ఈనాటి సూక్తి",
                      mr: "सुविचार",
                      ta: "இன்றைய பொൻமொழி",
                      gu: "આજનો સુવિચાર",
                      kn: "ಇಂದಿನ ಚಿಂತನೆ",
                      ml: "ഇന്നത്തെ ചിന്ത",
                      pa: "ਅੱਜ ਦਾ ਵਿਚਾਰ",
                      or: "ଆଜਿର ଚିନ୍ତାଧାରା",
                      as: "আজিলৈ সুবাণী",
                      ur: "آج کا قول",
                      ks: "آج کا قول"
                    };
                    return quoteLabelTranslations[lang] || quoteLabelTranslations.en;
                  })()}
                </span>
                <p className={`carousel-quote-text ${quoteClass}`}>"{quoteText}"</p>
              </div>
              <div className="carousel-buttons">
                <button className="carousel-btn" onClick={prevQuote} aria-label="Previous quote">&lt;</button>
                <button className="carousel-btn" onClick={nextQuote} aria-label="Next quote">&gt;</button>
              </div>
            </div>
          </div>
        </div>

        {/* WHY BJCC curtain scroll - Restored Container */}
        <section className="why-bjcc-curtain" id="features" aria-labelledby="features-heading">
          {/* Wave Top Cutout */}
          <div className="why-curtain-wave">
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
            </svg>
          </div>

          <div id="why-bjcc-intro" className="why-curtain-panel why-curtain-panel--intro">
            {/* Elegant Glowing Background Orbs */}
            <div className="why-curtain-glow-1" />
            <div className="why-curtain-glow-2" />

            <div className="why-curtain-inner scroll-fade-in" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', alignItems: 'center', justifyContent: 'space-between', gap: '4rem', width: '100%' }}>
              <div style={{ flex: '1 1 60%', minWidth: '50%', animation: 'phoneTiltFloat 12s ease-in-out infinite' }}>
                <p className="why-curtain-label">{ui("whyLabel")}</p>
                <h2 className="why-curtain-title" id="features-heading">
                  {ui("whyTitle")}
                </h2>
                <p className="why-curtain-sub">
                {(() => {
                  const whySubFullTranslations = {
                    en: "A full-stack multilingual legal platform bridging the gap between citizens and the Indian judicial system through ASR, AI translation, and voice synthesis. Users can speak their legal queries in any Indian language, which are automatically transcribed, translated, and converted back to speech, ensuring seamless two-way communication. The platform provides real-time access to legal documents, case updates, and court procedures in regional languages, empowering every citizen to navigate the legal system with confidence regardless of their linguistic background.",
                    hi: "ASR, AI अनुवाद और वॉइस सिंथेसिस के माध्यम से नागरिकों और भारतीय न्यायिक प्रणाली के बीच की खाई को पाटने वाला एक पूर्ण बहुभाषी कानूनी मंच। उपयोगकर्ता किसी भी भारतीय भाषा में अपने कानूनी प्रश्न बोल सकते हैं, जो स्वचालित रूप से ट्रांसक्राइब, अनुवादित और वापस भाषण में परिवर्तित हो जाते हैं, जिससे निर्बाध दो-तरफा संचार सुनिश्चित होता है। यह मंच क्षेत्रीय भाषाओं में कानूनी दस्तावेजों, केस अपडेट और अदालती प्रक्रियाओं तक वास्तविक समय में पहुंच प्रदान करता है, जिससे प्रत्येक नागरिक को अपनी भाषाई पृष्ठभूमि की परवाह किए बिना आत्मविश्वास के साथ कानूनी प्रणाली का उपयोग करने में मदद मिलती है।",
                    bn: "এএসআর, এআই অনুবাদ এবং ভয়েস সিন্থেসিসের মাধ্যমে নাগরিক এবং ভারতীয় বিচার ব্যবস্থার মধ্যে ব্যবধান দূর করার জন্য একটি সম্পূর্ণ বহুভাষিক আইনি প্ল্যাটফর্ম। ব্যবহারকারীরা যেকোনো ভারতীয় ভাষায় তাদের আইনি প্রশ্ন বলতে পারেন, যা স্বয়ংক্রিয়ভাবে প্রতিলিপি করা হয়, অনুবাদ করা হয় এবং আবার ভয়েসে রূপান্তরিত হয়, যা নির্বিঘ্ন দ্বিমুখী যোগাযোগ নিশ্চিত করে। প্ল্যাটফর্মটি আঞ্চলিক ভাষায় আইনি নথিপত্র, কেস আপডেট এবং আদালতের পদ্ধতিতে রিয়েল-টাইম অ্যাক্সেস প্রদান করে, যা প্রতিটি নাগরিককে তাদের ভাষাগত পটভূমি নির্বিশেষে আত্মবিশ্বাসের সাথে আইনি ব্যবস্থা পরিচালনা করতে সক্ষম করে।",
                    te: "ASR, AI అనువాదం మరియు వాయిస్ సింథసిస్ ద్వారా పౌరులకు మరియు భారతీయ న్యాయ వ్యవస్థకు మధ్య ఉన్న అంతరాన్ని పూడ్చేందుకు ఒక పూర్తి బహుభాషా న్యాయ వేదిక. వినియోగదారులు తమ న్యాయపరమైన ప్రశ్నలను ఏ భారతీయ భాషలోనైనా మాట్లాడవచ్చు, ఇవి స్వయంచాలకంగా లిప్యంతరీకరించబడతాయి, అనువదించబడతాయి మరియు తిరిగి ప్రసంగంగా మార్చబడతాయి, ఇది అతుకులు లేని రెండు-మార్గం కమ్యూనికేషన్‌ను నిర్ధారిస్తుంది. ఈ ప్లాట్‌ఫారమ్ ప్రాంతీయ భాషలలో చట్టపరమైన పత్రాలు, కేసు నవీకరణలు మరియు కోర్టు విధానాలకు నిజ-సమయ ప్రాప్యతను అందిస్తుంది, ప్రతి పౌరుడు వారి భాషా నేపథ్యంతో సంబంధం లేకుండా నమ్మకంతో న్యాయ వ్యవస్థను నావిగేట్ చేయడానికి వీలు కల్పిస్తుంది.",
                    mr: "एएसआर, एआय भाषांतर आणि व्हॉईस सिंथेसिसद्वारे नागरिक आणि भारतीय न्यायव्यवस्था यामधील अंतर कमी करण्यासाठी एक संपूर्ण बहुभाषिक कायदेशीर व्यासपीठ. वापरकर्ते कोणत्याही भारतीय भाषेत त्यांच्या कायदेशीर शंका बोलू शकतात, ज्या स्वयंचलितपणे लिप्यंतरित, भाषांतरित आणि पुन्हा भाषणात रूपांतरित केल्या जातात, ज्यामुळे अखंड द्वि-मार्गी संवाद सुनिश्चित होतो. हे व्यासपीठ प्रादेशिक भाषांमध्ये कायदेशीर दस्तऐवज, केस अपडेट्स आणि न्यायालयाच्या कार्यपद्धतींमध्ये रिअल-टाइम प्रवेश प्रदान करते, प्रत्येक नागरिकाला त्यांच्या भाषिक पार्श्वभूमीचा विचार न करता आत्मविश्वासाने कायदेशीर प्रणाली वापरण्यास सक्षम करते.",
                    ta: "ASR, AI மொழிபெயர்ப்பு மற்றும் குரல் தொகுப்பு மூலம் குடிமக்களுக்கும் இந்திய நீதித்துறைக்கும் இடையிலான இடைவெளியைக் குறைப்பதற்கான ஒரு முழுமையான பன்மொழி சட்ட தளம். பயனர்கள் எந்தவொரு இந்திய மொழியிலும் தங்களது சட்டப்பூர்வ கேள்விகளைப் பேசலாம், அவை தானாகவே படியெடுக்கப்பட்டு, மொழிபெயர்க்கப்பட்டு, மீண்டும் உரையாக மாற்றப்பட்டு, தடையற்ற இருவழித் தொடர்பை உறுதி செய்கின்றன. இத்தளம் பிராந்திய மொழிகளில் சட்ட ஆவணங்கள், வழக்கு அறிவிப்புகள் மற்றும் நீதிமன்ற நடைமுறைகளுக்கான நிகழ்நேர அணுகலை வழங்குகிறது, மேலும் ஒவ்வொரு குடிமகனும் தங்களது மொழிப் பின்னணியைப் பொருட்படுத்தாமல் நம்பிக்கையுடன் நீதித்துறையைப் பயன்படுத்த உதவுகிறது.",
                    gu: "ASR, AI અનુવાદ અને વૉઇસ સિન્થેસિસ દ્વારા નાગરಿಕો અને ભારતીય ન્યાય પ્રણાલી વચ્ચેના અંતરને દૂર કરવા માટેનું એક સંપૂર્ણ બહુભાષી કાનૂની પ્લેટફોર્મ. વપરાશકર્તાઓ કોઈપણ ભારતીય ભાષામાં તેમના કાનૂની પ્રશ્નો બોલી શકે છે, જે આપમેળે ટ્રાન્સક્રાઇબ, અનુવાદ અને ફરીથી ભાષણમાં રૂપાંતરિત થાય છે, જે સીમલેસ દ્વિ-માર્ગી સંચાર સુનિશ્ચિત કરે છે. આ પ્લેટફોર્મ પ્રદેશિક ભાષાઓમાં કાનૂની દસ્તાવેજો, કેસ અપડેટ્સ અને કોર્ટની પ્રક્રિયાઓ સુધી રીઅલ-ટાઇમ ઍક્સેસ પ્રદાન કરે છે, દરેક નાગરિકને તેમની ભાષાકીય પૃષ્ઠભૂમિને ધ્યાનમાં લીધા વિના આત્મવિશ્વાસ સાથે કાનૂની પ્રણાલીનો ઉપયોગ કરવા સક્ષમ બનાવે છે.",
                    kn: "ASR, AI ಅನುವಾದ ಮತ್ತು ಧ್ವನಿ ಸಂಶ್ಲೇಷಣೆಯ ಮೂಲಕ ನಾಗರಿಕರು ಮತ್ತು ಭಾರತೀಯ ನ್ಯಾಯಾಂಗ ವ್ಯವಸ್ಥೆಯ ನಡುವಿನ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಒಂದು పೂರ್ಣ ಪ್ರಮಾಣದ ಬಹುಭಾಷಾ ಕಾನೂನು ವೇದಿಕೆ. ಬಳಕೆದಾರರು ಯಾವುದೇ ಭಾರತೀಯ ಭಾಷೆಯಲ್ಲಿ ತಮ್ಮ ಕಾನೂನು ಪ್ರಶ್ನೆಗಳನ್ನು ಮಾತನಾಡಬಹುದು, ಇವುಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲಿಪ್ಯಂತರ ಮಾಡಲಾಗುತ್ತದೆ, ಭಾಷಾಂತರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಮರಳಿ ಭಾಷಣಕ್ಕೆ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ, ಇದು ತಡೆರಹಿತ ದ್ವಿಮುಖ ಸಂವಹನವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ. ಈ ವೇದಿಕೆಯು ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳಲ್ಲಿ ಕಾನೂನು ದಾಖಲೆಗಳು, ಪ್ರಕರಣದ ನವೀಕರಣಗಳು ಮತ್ತು ನ್ಯಾಯಾಲಯದ ಕಾರ್ಯವಿಧಾನಗಳಿಗೆ ನೈಜ-ಸಮಯದ ಪ್ರವೇಶವನ್ನು ಒದಗಿಸುತ್ತದೆ, ಪ್ರತಿ ನಾಗರಿಕನು ತನ್ನ ಭಾಷಾ ಹಿನ್ನೆಲೆಯನ್ನು ಲೆಕ್ಕಿಸದೆ ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಕಾನೂನು ವ್ಯವಸ್ಥೆಯನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ.",
                    ml: "ASR, AI വിവർത്തനം, വോയ്‌സ് സിന്തസിസ് എന്നിവയിലൂടെ പൗരന്മാരും ഇന്ത്യൻ നീതിന്യായ വ്യവസ്ഥയും തമ്മിലുള്ള അന്തരം കുറയ്ക്കുന്നതിനുള്ള ഒരു പൂർണ്ണ ബഹുഭാഷಾ നിയമ പ്ലാറ്റ്‌ഫോം. ഉപയോക്താക്കൾക്ക് ഏത് ഇന്ത്യൻ ഭാഷയിലും അവരുടെ നിയമപരമായ സംശയങ്ങൾ സംസാരിക്കാം, അവ സ്വയമേവ ട്രാൻസ്ക്രൈബ് ചെയ്യപ്പെടുകയും വിവർത്തനം ചെയ്യപ്പെടുകയും വീണ്ടും സംഭാഷണമാക്കി മാറ്റുകയും ചെയ്യുന്നു, ഇത് തടസ്സമില്ലാത്ത ഇരുവശങ്ങളിലുമുള്ള ആശയവിനിമയം ഉറപ്പാക്കുന്നു. ഈ പ്ലാറ്റ്‌ഫോം പ്രാദേശിക ഭാഷകളിൽ നിയമപരമായ രേഖകൾ, കേസ് അപ്‌ഡേറ്റുകൾ, കോടതി നടപടിക്രമങ്ങൾ എന്നിവയിലേക്ക് തത്സമയ ആക്‌സസ് നൽകുന്നു, ഓരോ പൗരനും അവരുടെ ഭാഷാ പശ്ചാത്തലം നോക്കാതെ ആത്മവിശ്വസത്തോടെ നിയമവ്യവസ്ഥ ഉപയോഗിക്കാൻ പ്രാപ്തരാക്കുന്നു.",
                    pa: "ASR, AI ਅਨੁਵਾਦ ਅਤੇ ਵੌਇਸ ਸਿੰਥੇਸਿਸ ਦੁਆਰਾ ਨਾਗਰਿਕਾਂ ਅਤੇ ਭਾਰਤੀ ਨਿਆਇਕ ਪ੍ਰਣਾਲੀ ਵਿਚਕਾਰ ਪਾੜੇ ਨੂੰ ਪੂਰਾ ਕਰਨ ਲਈ ਇੱਕ ਸੰਪੂਰਨ ਬਹੁਭਾਸ਼ਾਈ ਕਾਨੂੰਨੀ ਪਲੇਟਫਾਰਮ। ਉਪਭੋਗਤਾ ਕਿਸੇ ਵੀ ਭਾਰਤੀ ਭਾਸ਼ਾ ਵਿੱਚ ਆਪਣੇ ਕਾਨੂੰਨੀ ਸਵਾਲ ਬੋਲਦੇ ਹਨ, ਜੋ ਕਿ ਸਵੈਚਲਿਤ ਤੌਰ 'ਤੇ ਟ੍ਰਾਂਸਕ੍ਰਾਈਬ, ਅਨੁਵਾਦ ਅਤੇ ਵਾਪਸ ਭਾਸ਼ਣ ਵਿੱਚ ਬਦਲ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਨਿਰਵਿਘਨ ਦੋ-ਪੱਖੀ ਸੰਚਾਰ ਯਕੀਨੀ ਹੁੰਦਾ ਹੈ। ਇਹ ਪਲੇਟਫਾਰਮ ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਕਾਨੂੰਨੀ ਦਸਤਾਵੇਜ਼ਾਂ, ਕੇਸ ਅਪਡੇਟਾਂ ਅਤੇ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆਵਾਂ ਤੱਕ ਰੀਅਲ-ਟਾਈਮ ਪਹੁੰਚ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਹਰੇਕ ਨਾਗਰਿਕ ਨੂੰ ਉਹਨਾਂ ਦੇ ਭਾਸ਼ਾਈ ਪਿਛੋਕੜ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਆਤਮਵਿਸ਼ਵਾਸ ਨਾਲ ਕਾਨੂੰਨੀ ਪ੍ਰਣਾਲੀ ਦੀ ਵਰਤੋਂ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ।",
                    or: "ASR, AI ଅନୁବାଦ ଏବଂ ଭଏସ୍ ସିନ୍ଥେସିସ୍ ମାଧ୍ୟମରେ ନାଗରିକ ଏବଂ ଭାରତୀୟ ନ୍ୟାୟିକ ବ୍ୟବସ୍ଥା ମଧ୍ୟରେ ଥିବା ବ୍ୟବଧାନକୁ ଦୂର କରିବା ପାଇଁ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ବହୁଭାଷୀ ଆଇନଗତ ପ୍ଲାଟଫର୍ମ। ବ୍ୟବହାରକାରୀମାନେ ଯେକୌଣସି ଭାରତୀୟ ଭାଷାରେ ସେମାନଙ୍କର ଆଇନଗତ ପ୍ରଶ୍ନ କହିପାରିବେ, ଯାହା ସ୍ୱୟଂଚାଳିତ ଭାବରେ ପ୍ରତିଲਿପିତ, ଅନୁବାଦିତ ଏବଂ ପୁନର୍ବାର ଭାଷଣରେ ପରିଣତ ହୋଇଥାଏ, ଯାହା ନିରବଚ୍ଛିନ୍ନ ଦ୍ୱିମୁଖୀ ଯୋଗାଯੋଗକୁ ସୁନିଶ୍ଚିତ କରେ। ଏହି ପ୍ଲାଟଫର୍ମ ଆଞ୍ଚଳിക ଭାଷାରେ ଆଇନଗତ ଦଲିଲ, କେସ୍ ଅପଡେଟ୍ ଏବଂ କୋର୍ଟ ପ୍ରକ୍ରିୟା ପାଇଁ ରିଅଲ-ଟାଇମ୍ ପ୍ରବେଶ ପ୍ରଦାନ କରିଥାଏ, ଯାହା ପ୍ରତ୍ୟେକ ନାଗରିକଙ୍କୁ ସେମାନଙ୍କର ଭାଷାଭିତ୍ତିକ ପୃଷ୍ଠଭૂମି ନିର୍ବିଶେଷରେ ଆତ୍ମବਿଶ୍ୱାସର ସହିତ ଆଇନଗତ ପ୍ରଣାଳୀର ବ୍ୟବହାର କରିବାକୁ ସକ୍ଷମ କରିଥାଏ।",
                    as: "ASR, AI অনুবাদ আৰু ভইচ চিন্থেছিছৰ জৰিয়তে নাগৰিক আৰু ভাৰਤীয় ন্যায়িক ব্যৱস্থাৰ মাজৰ দূৰত্ব দূৰ কৰাৰ বাবে এটা সম্পূৰ্ণ বহুভাষিক আইনী মঞ্চ। ব্যৱহাৰকাৰীয়ে যিকোনো ভাৰতীয় ভাষাত নিজৰ আইনী প্ৰশ্নসমূহ ক’ব পাৰে, যিবোৰ স্বয়ংক্ৰিয়ভাৱে ট্ৰেন্সক্ৰাইৱ, অনুবাদ আৰু পুনৰ ভাষণলৈ ৰূপান্তৰিত হয়, যাৰ ফলত মসৃণ দ্বিমুখী যোগাযোগ নিশ্চিত হয়। এই মঞ্চই আঞ্চলিক ভাষাত আইনী নথি-পত্ৰ, কেছ আপডেট আৰু আদালতৰ প্ৰক্ৰিয়াত ৰিয়েল-টাইম প্ৰৱেশ প্ৰদান কৰে, যাৰ ফলত প্ৰতিগৰাকী নাগৰিকক তেওঁলোকৰ ভাষাগত পটভূমি নিৰ্বিশেষে আত্মবিশ্বাসেৰে আইনী ব্যৱস্থাটো ব্যৱহাਰ কৰিবলৈ সক্ষম কৰে।",
                    ur: "ASR، AI ترجمہ اور آواز کی ترکیب کے ذریعے شہریوں اور بھارتی عدالتی نظام کے درمیان خلیج کو پاٹنے والا ایک مکمل کثیر لسانی قانونی پلیٹ فارم۔ صارفین کسی بھی ہندوستانی زبان میں اپنے قانونی سوالات بول سکتے ہیں، جنہیں خود بخود نقل، ترجمہ اور واپس تقریر میں تبدیل کیا جاتا ہے، جس سے ہموار دو طرفہ مواصلات کو یقینی بنایا جاتا ہے۔ یہ پلیٹ فارم علاقائی زبانوں میں قانونی دستاویزات، کیس اپ ڈیٹس اور عدالتی طریقہ کار تک حقیقی وقت تک رسائی فراہم کرتا ہے، جس سے ہر شہری کو اپنے لسانی پس منظر سے قطع نظر اعتماد کے ساتھ قانونی نظام کو نیویگیٹ کرنے کی ترغیب ملتی ہے۔",
                    ks: "ASR، AI ترجمہ اور آواز کی ترکیب کے ذریعے شہریوں اور بھارتی عدالتی نظام کے درمیان خلیج کو پاٹنے والا ایک مکمل کثیر لسانی قانونی پلیٹ فارم۔ صارفین کسی بھی ہندوستانی زبان میں اپنے قانونی سوالات بول سکتے ہیں، جنہیں خود بخود نقل، ترجمہ اور واپس تقریر میں تبدیل کیا جاتا ہے، جس سے ہموار دو طرفہ مواصلات کو یقینی بنایا جاتا ہے۔ یہ پلیٹ فارم علاقائی زبانوں میں قانونی دستاویزات، کیس اپ ڈیٹس اور عدالتی طریقہ کار تک حقیقی وقت تک رسائی فراہم کرتا ہے، جس سے ہر شہری کو اپنے لسانی پس منظر سے قطع نظر اعتماد کے ساتھ قانونی نظام کو نیویگیٹ کرنے کی ترغیب ملتی ہے۔"
                  };
                  return whySubFullTranslations[lang] || whySubFullTranslations.en;
                })()}
              </p>
              </div>
            </div>

            <div style={{ position: 'absolute', right: '10%', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
              <img src="/phone.jpeg" alt="BJCC App on Phone" style={{ width: '100%', maxWidth: '420px', maxHeight: '700px', objectFit: 'contain', borderRadius: '40px', mixBlendMode: 'multiply', animation: 'phoneTiltFloat 12s ease-in-out infinite' }} />
            </div>
          </div>

          {/* 3D Features Rotating Cylinder Track (Overlapping Curtain-Slide-Up) */}
          <div
            id="features-3d"
            ref={featuresContainerRef}
            className="why-bjcc-3d-track"
            aria-label="Interactive 3D Features Carousel"
          >
            {/* Wave Top Cutout (over the intro panel) */}
            <div className="features-curtain-wave">
              <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
              </svg>
            </div>

            <div
              className="features-sticky-viewport"
              style={{
                backgroundColor:
                  activeFeatureIdx === 3
                    ? "#050b16" // Feature 4: Voice-First UX (Navy Blue)
                    : activeFeatureIdx === 1
                      ? "#092415" // Feature 2: Judicial Search (Premium Light-Greenish Dark Slate)
                      : "#181717" // Default Dark Grey
              }}
            >
              {/* Ikjunim floating triangle particles */}
              <canvas ref={triangleCanvasRef} className="features-triangle-canvas" aria-hidden="true" />

              {/* Ambient glows */}
              <div className="features-ambient-glow features-glow-1" />
              <div className="features-ambient-glow features-glow-2" />

              {/* Feature badge — top center, changes with active */}
              <div className="features-ikjunim-badge" key={`badge-${activeFeatureIdx}`}>
                <span className="pill-dot" />
                <span>FEATURE {String(activeFeatureIdx + 1).padStart(2, "0")}</span>
              </div>

              {/* Circular Floating Text Background */}
              <div className="features-circular-bg" aria-hidden="true">
                {[
                  { r: 15, count: 12, color: '#a7f3d0', opacity: 1, size: 'clamp(1.4rem, 2vw, 1.8rem)' },
                  { r: 25, count: 18, color: '#34d399', opacity: 0.6, size: 'clamp(1.1rem, 1.5vw, 1.4rem)' },
                  { r: 35, count: 24, color: '#10b981', opacity: 0.3, size: 'clamp(0.8rem, 1vw, 1rem)' }
                ].map((ring, ringIdx) => {
                  return Array.from({ length: ring.count }).map((_, i) => {
                    const angle = (360 / ring.count) * i;
                    const letter = "abcdefghijklmnopqrstuvwxyz"[(ringIdx * 7 + i * 5) % 26];
                    return (
                      <div
                        key={`${ringIdx}-${i}`}
                        className="char-container"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-80px - ${ring.r}vmin)) rotate(-${angle}deg)`
                        }}
                      >
                        <span
                          className="char"
                          style={{
                            color: ring.color,
                            opacity: ring.opacity,
                            fontSize: ring.size,
                            animationDelay: `${(i % 5) * 0.5}s`
                          }}
                        >
                          {letter}
                        </span>
                      </div>
                    );
                  });
                })}
              </div>

              {/* Full-viewport 3D Scene */}
              <div className="features-3d-scene-container">
                <div
                  ref={ringRef}
                  className="features-3d-ring"
                >
                  {localizedFeatures.map((f, i) => {
                    const isActive = activeFeatureIdx === i;
                    return (
                      <div
                        key={i}
                        className={`features-3d-card${isActive ? " active" : ""}`}
                        style={{ transform: `rotateY(${i * 90}deg) translateZ(var(--translate-z))` }}
                        onClick={() => scrollToFeature(i)}
                      >
                        <div className="features-card-content">
                          <span className="features-card-number">{i + 1}</span>
                          <h3 className="features-card-title">{f.title}</h3>
                          <p className="features-card-desc">{f.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Nav arrows — far left & right */}
              <button
                type="button"
                className="features-nav-arrow arrow-prev"
                onClick={() => scrollToFeature(Math.max(activeFeatureIdx - 1, 0))}
                disabled={activeFeatureIdx === 0}
                aria-label="Previous Feature"
              >
                ←
              </button>
              <button
                type="button"
                className="features-nav-arrow arrow-next"
                onClick={() => scrollToFeature(Math.min(activeFeatureIdx + 1, 3))}
                disabled={activeFeatureIdx === 3}
                aria-label="Next Feature"
              >
                →
              </button>

              {/* Bottom dots */}
              <div className="features-indicator-dots">
                {localizedFeatures.map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    className={`features-dot${activeFeatureIdx === i ? " active" : ""}`}
                    onClick={() => scrollToFeature(i)}
                    aria-label={`Go to feature ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ TESTIMONIALS SECTION ═══════════════ */}
        <section
          className="ag-section scroll-fade-in page-up-animation"
          id="about"
          aria-labelledby="testimonials-heading"
          style={{
            position: "relative",
            overflow: "hidden", // Restored back to plain straight transition
            padding: "100px 24px 120px 24px",
            background: "#050b16",
            borderRadius: 0,
            margin: 0,
            width: "100%",
            boxSizing: "border-box"
          }}
        >
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            src="https://cdn.dribbble.com/userupload/47758546/file/f7ba3d13101419959e036a9826acc973.mp4"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
              pointerEvents: "none"
            }}
          />
          {/* Dark Overlay for contrast */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "linear-gradient(180deg, rgba(5, 11, 22, 0.4) 0%, rgba(5, 11, 22, 0.85) 100%)",
              zIndex: 0,
              pointerEvents: "none"
            }}
          />

          {/* Content Wrapper */}
          <div style={{ position: "relative", zIndex: 1, maxWidth: 1180, margin: "0 auto" }}>
            <h2 className="ag-section-title scroll-fade-in delay-1" style={{ color: "#ffffff", textAlign: "left", paddingLeft: 8, margin: 0, textTransform: "uppercase" }}>
              {ui("impactLabel")}
            </h2>
            <h2 className="ag-section-title scroll-fade-in delay-2" id="testimonials-heading" style={{ color: "#ffffff", textAlign: "left", paddingLeft: 8, margin: "12px 0 0 0" }}>
              {ui("impactTitle").split("\n")[0]}
            </h2>

            <div className="ag-testimonials-deck-container">
              {localizedTestimonials.map((tm, i) => {
                const diff = (i - activeTestimonialIdx + 3) % 3;
                let cardClass = "";
                if (diff === 0) cardClass = "card-center";
                else if (diff === 1) cardClass = "card-right";
                else if (diff === 2) cardClass = "card-left";

                return (
                  <div
                    key={i}
                    className={`ag-testimonial-deck-card ${cardClass}`}
                    onClick={() => setActiveTestimonialIdx(i)}
                  >
                    <div>
                      <p className="ag-testimonial-text">{tm.quote}</p>
                    </div>
                    <div>
                      <div className="ag-testimonial-author">{tm.author}</div>
                      <div className="ag-testimonial-role">{tm.role}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
