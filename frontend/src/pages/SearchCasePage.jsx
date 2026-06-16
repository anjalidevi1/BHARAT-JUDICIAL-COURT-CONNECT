import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getTranslations, LABEL_TO_CODE } from "./ui_translations";
import "./IndiaInnovation.css";

/* ─────────────────────── DATA ─────────────────────── */
const BJCC_LANGUAGES = [
  "English", "हिंदी", "বাংলা", "తెలుగు", "मराठी", "தமிழ்", "ગુજરાતી", "ಕನ್ನಡ",
  "മലയാളം", "ਪੰਜਾਬੀ", "ଓଡ଼ିଆ", "অসমীয়া", "मैथिली", "संस्कृत", "سندھی", "नेपाली",
  "डोगरी", "कोंकणी", "बोडो", "মৈতৈলোন্", "اُردُو", "کٲشُر",
];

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
    const done = () => {
      window.speechSynthesis.removeEventListener("voiceschanged", done);
      resolve(window.speechSynthesis.getVoices());
    };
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
  if (r.status === 401) {
    localStorage.removeItem("isi_token");
    window.location.href = "/login?msg=Session+expired.+Please+login+again.";
    return null;
  }
  return await r.json();
}

/* ─────────────────────── MAIN COMPONENT ─────────────────────── */
export default function SearchCasePage() {
  const navigate = useNavigate();
  // State variables synchronized with sessionStorage/localStorage
  const [q, setQ] = useState(() => {
    const saved = sessionStorage.getItem("isi_search_q");
    return saved !== null ? saved : "Aadhaar privacy";
  });
  const [court, setCourt] = useState(() => sessionStorage.getItem("isi_search_court") || "");
  const [lang, setLang] = useState(() => localStorage.getItem("isi_lang") || "en");
  const [selectedLangDisplay, setSelectedLangDisplay] = useState(() => localStorage.getItem("isi_lang_display") || "English");
  
  const [hits, setHits] = useState(() => {
    try {
      const saved = sessionStorage.getItem("isi_search_hits");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [kanoonRecent, setKanoonRecent] = useState([]);
  const [resultsEmpty, setResultsEmpty] = useState(() => {
    const saved = sessionStorage.getItem("isi_search_results_empty");
    return saved !== null ? saved === "true" : true;
  });
  const [resultsMessage, setResultsMessage] = useState(() => sessionStorage.getItem("isi_search_results_message") || "Run a search to see results.");
  const [isLoading, setIsLoading] = useState(false);
  
  const [whoChip, setWhoChip] = useState("Account");
  const [searchCache, setSearchCache] = useState({});
  
  const langWrapRef = useRef(null);
  const [langOpen, setLangOpen] = useState(false);

  // Save search states to sessionStorage on change
  useEffect(() => {
    sessionStorage.setItem("isi_search_q", q);
  }, [q]);

  useEffect(() => {
    sessionStorage.setItem("isi_search_court", court);
  }, [court]);

  useEffect(() => {
    sessionStorage.setItem("isi_search_hits", JSON.stringify(hits));
  }, [hits]);

  useEffect(() => {
    sessionStorage.setItem("isi_search_results_empty", String(resultsEmpty));
  }, [resultsEmpty]);

  useEffect(() => {
    sessionStorage.setItem("isi_search_results_message", resultsMessage);
  }, [resultsMessage]);

  // Close dropdown on click outside
  useEffect(() => {
    if (!langOpen) return;
    const onDoc = (e) => {
      if (langWrapRef.current && !langWrapRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [langOpen]);

  // Auth chip checking
  useEffect(() => {
    const token = localStorage.getItem("isi_token") || "";
    (async () => {
      if (token) {
        try {
          const r = await fetch("/api/innovation/auth/me", { headers: { Authorization: `Bearer ${token}` } });
          if (r.ok) {
            const me = await r.json();
            const who = me?.user?.name || me?.user?.email;
            if (who) setWhoChip(who);
          } else if (r.status === 401) {
            localStorage.removeItem("isi_token");
          }
        } catch { /* ignore */ }
      }
      if (!sessionStorage.getItem("isi_search_results_message")) {
        setResultsMessage("Type your query and click Search.");
      }
    })();
  }, []);

  const pickDisplayLang = (label) => {
    setSelectedLangDisplay(label);
    setLangOpen(false);
    const code = LABEL_TO_CODE[label] || "en";
    setLang(code);
    localStorage.setItem("isi_lang", code);
    localStorage.setItem("isi_lang_display", label);
  };

  // Re-run search when language changes
  useEffect(() => {
    if ((q || court) && (hits.length > 0 || resultsEmpty)) {
      void runJudicialSearch(q, court, lang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const runJudicialSearch = useCallback(async (qVal, courtVal, langVal, skipCache = false) => {
    const cacheKey = `isi_search_cache_${qVal}|${courtVal}|${langVal}`;

    // Show loading for minimum 300ms
    setIsLoading(true);
    const loadStart = Date.now();

    const finish = async (list, message) => {
      const elapsed = Date.now() - loadStart;
      const remaining = Math.max(0, 300 - elapsed);
      await new Promise((r) => setTimeout(r, remaining));
      setHits(list);
      setResultsEmpty(list.length === 0);
      if (message) setResultsMessage(message);
      setIsLoading(false);
    };

    if (!skipCache) {
      if (searchCache[cacheKey]) {
        const list = searchCache[cacheKey].results || [];
        await finish(list, null);
        return;
      }

      const local = localStorage.getItem(cacheKey);
      if (local) {
        try {
          const d = JSON.parse(local);
          const list = d.results || [];
          setSearchCache((prev) => ({ ...prev, [cacheKey]: d }));
          await finish(list, null);
          return;
        } catch { /* corrupt cache, fall through */ }
      }
    }

    const url = `/api/innovation/judicial/search?q=${encodeURIComponent(qVal)}&court=${encodeURIComponent(courtVal)}&lang=${encodeURIComponent(langVal)}&limit=8`;
    try {
      const d = await apiGet(url);
      if (d?.detail) {
        await finish([], "Error: " + d.detail);
        return;
      }
      const list = d.results || [];
      setSearchCache((prev) => ({ ...prev, [cacheKey]: d }));
      localStorage.setItem(cacheKey, JSON.stringify(d));
      await finish(list, "No results. Try different keywords (Act name / section / parties).");
    } catch (err) {
      await finish([], "Request Failed: " + err.message);
      console.error(err);
    }
  }, [searchCache]);

  const doSearch = useCallback(() => runJudicialSearch(q, court, lang), [q, court, lang, runJudicialSearch]);

  const loadKanoonRecent = useCallback(async (langVal = "en") => {
    try {
      const d = await apiGet(`/api/innovation/judicial/search?q=${encodeURIComponent("recent judgments india")}&limit=8&lang=${langVal}`);
      const list = d?.results || [];
      const seen = new Set();
      const unique = [];
      const strip = (s) => (s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();
      for (const item of list) {
        const key = `${strip(item?.title)}|${(item?.date || "0000").split("-")[0]}`;
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push(item);
        if (unique.length >= 8) break;
      }
      setKanoonRecent(unique);
    } catch {
      setKanoonRecent([]);
    }
  }, []);

  useEffect(() => {
    void loadKanoonRecent(lang);
  }, [lang, loadKanoonRecent]);

  const onWhoChipClick = useCallback((e) => {
    const token = localStorage.getItem("isi_token");
    if (!token) return;
    e.preventDefault();
    let u = {};
    try { u = JSON.parse(localStorage.getItem("isi_user") || "{}"); } catch { u = {}; }
    const name = (u?.name || u?.email || "Account").toString();
    const ok = window.confirm(`Logged in as: ${name}\n\nPress OK to logout.`);
    if (ok) {
      localStorage.removeItem("isi_token");
      localStorage.removeItem("isi_user");
      navigate("/signup");
    }
  }, [navigate]);

  const openDocFromSearch = useCallback((doc) => {
    if (!doc?.id) return;
    try { sessionStorage.setItem(`isi_case_cache_${doc.id}`, JSON.stringify(doc)); } catch { }
    navigate(`/case?id=${encodeURIComponent(doc.id)}`);
  }, [navigate]);

  const openSource = useCallback((url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const t = getTranslations(lang);

  return (
    <>
      <div className="bjcc-shell search-page-shell" id="top" style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", overflow: "hidden", background: "#0d0d10" }}>
        
        {/* Animated Particle SVG Background */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: "url('https://cdn.svgator.com/images/2022/06/use-svg-as-background-image-particle-strokes.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
            opacity: 0.45,
            zIndex: 0,
            pointerEvents: "none"
          }}
        />
        {/* Glowing Orb 1 */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "-5%",
            width: "clamp(300px, 45vw, 600px)",
            height: "clamp(300px, 45vw, 600px)",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0
          }}
        />
        {/* Glowing Orb 2 */}
        <div
          style={{
            position: "absolute",
            bottom: "-15%",
            left: "10%",
            width: "clamp(250px, 35vw, 500px)",
            height: "clamp(250px, 35vw, 500px)",
            background: "radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0
          }}
        />
        
        {/* ═══════════════ SEARCH PAGE HEADER (matches home) ═══════════════ */}
        <header className="search-page-header ag-header">
          {/* Header Left Split */}
          <div className="header-left-split">
            <Link to="/" onClick={onWhoChipClick} className="nav-greeting-text">
              <span>HI, {whoChip}</span>
            </Link>
          </div>

          {/* Header Middle Split */}
          <div className="header-middle-split">
            <Link to="/" className="search-back-link">
              Back to Explore
            </Link>
          </div>

          {/* Header Right Split */}
          <div className="header-right-split">
            <div className="header-tools">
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

              {whoChip === "Account" ? (
                <Link to="/login" className="user-profile-btn">
                  {t.navSignIn || "Sign in"}
                </Link>
              ) : (
                <button type="button" className="user-profile-btn" onClick={onWhoChipClick}>
                  👤 {whoChip}
                </button>
              )}
            </div>
          </div>
        </header>

        {/* ═══════════════ MAIN SEARCH CONTENT AREA ═══════════════ */}
        <main className="search-page-main" style={{ position: "relative", zIndex: 2, padding: "16px clamp(20px, 5vw, 56px)" }}>
          
          {/* Header Title Section */}
          <div className="search-page-intro" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 20 }}>
            <h1 className="ag-section-title" style={{ 
              fontFamily: "'Space Grotesk', sans-serif", 
              fontWeight: 800, 
              fontSize: "1.15rem", 
              color: "#ffffff", 
              margin: 0, 
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              textShadow: "-1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000, 0px 2px 5px rgba(0,0,0,0.95)"
            }}>
              {t.searchTitle || "Search case law."}
            </h1>
          </div>



          <div className="ag-glass-card search-page-panel" style={{ position: "relative" }}>

            {/* ── LOADING OVERLAY ── */}
            {isLoading && (
              <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                background: "rgba(255, 255, 255, 0.92)",
                backdropFilter: "blur(8px)",
                zIndex: 20,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
              }}>
                {/* Spinner ring */}
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  border: "4px solid rgba(124, 58, 237, 0.15)",
                  borderTopColor: "#7c3aed",
                  animation: "bjcc-spin 0.8s linear infinite",
                }} />
                <p style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  color: "#0f172a",
                  margin: 0,
                  letterSpacing: "0.02em",
                }}>
                  Searching judicial records…
                </p>
                <p style={{
                  fontSize: "0.82rem",
                  color: "#64748b",
                  margin: 0,
                }}>
                  Fetching relevant case law for you
                </p>
                <style>{`
                  @keyframes bjcc-spin {
                    to { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            )}

              <div className="ag-search-panel">
                <div className="ag-search-box" style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, marginBottom: 16, alignItems: "end" }}>
                  <div>
                    <label htmlFor="ii-q" className="ag-field-label" style={{ display: "block", fontSize: "0.78rem", fontWeight: 800, color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>
                      {t.searchLabel || "Search"}
                    </label>
                    <input
                      id="ii-q"
                      className="ag-input"
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder={t.askPlaceholder || "Ask: What are key points on Aadhaar privacy?"}
                      onKeyDown={(e) => e.key === "Enter" && void doSearch()}
                      style={{ width: "100%", boxSizing: "border-box", color: "#000000", fontWeight: "600" }}
                    />
                  </div>
                  <div>
                    <label htmlFor="ii-court" className="ag-field-label" style={{ display: "block", fontSize: "0.78rem", fontWeight: 800, color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>
                      {t.courtCategory || "Select Legal Category"}
                    </label>
                    <select
                      id="ii-court"
                      className="ag-select"
                      value={court}
                      onChange={(e) => {
                        const v = e.target.value;
                        setCourt(v);
                        if (v) {
                          // Clear q so backend uses category-only browsing path
                          // (empty q + court = return ALL docs matching that category, no score filter)
                          setQ("");
                          void runJudicialSearch("", v, lang, true);
                        }
                      }}
                      style={{ width: "100%", color: "#000000", fontWeight: "600" }}
                    >
                      <option value="">{t.allCourts || "All Category"}</option>
                      <option value="Civil Dispute">Civil Dispute</option>
                      <option value="Criminal Offence">Criminal Offence</option>
                      <option value="PIL">PIL</option>
                      <option value="Fundamental Rights">Fundamental Rights</option>
                      <option value="Right to Privacy">Right to Privacy</option>
                      <option value="Taxation & GST">Taxation & GST</option>
                      <option value="Insolvency & Bankruptcy">Insolvency & Bankruptcy</option>
                      <option value="Arbitration & ADR">Arbitration & ADR</option>
                      <option value="Matrimonial & Divorce">Matrimonial & Divorce</option>
                      <option value="Succession & Wills">Succession & Wills</option>
                      <option value="Service & Pension">Service & Pension</option>
                      <option value="Land Acquisition">Land Acquisition</option>
                      <option value="Real Estate (RERA)">Real Estate (RERA)</option>
                      <option value="Cybercrime & IT Act">Cybercrime & IT Act</option>
                      <option value="Case File / FIR">Case File / FIR</option>
                    </select>
                  </div>
                </div>

                <div className="ag-search-actions" style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                  <button
                    id="btn-search"
                    className="ag-btn-sm accent"
                    style={{
                      padding: "16px 36px",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      borderRadius: 12,
                      background: "#7c3aed",
                      color: "#ffffff",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      boxShadow: "0 4px 12px rgba(124, 58, 237, 0.3)"
                    }}
                    onClick={() => void doSearch()}
                  >
                    {t.btnSearch || "Search"}
                  </button>
                  <button
                    id="btn-examples"
                    className="ag-btn-sm"
                    style={{
                      padding: "16px 28px",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      borderRadius: 12,
                      background: "rgba(255, 255, 255, 0.12)",
                      color: "#ffffff",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      cursor: "pointer",
                      transition: "all 0.2s ease"
                    }}
                    onClick={() => {
                      setQ("Aadhaar privacy");
                      setCourt("Right to Privacy");
                      void runJudicialSearch("Aadhaar privacy", "Right to Privacy", lang);
                    }}
                  >
                    {t.btnExamples || "Load examples"}
                  </button>
                </div>

                {/* Results Section */}
                {!isLoading && (
                  <div>
                    <h3 className="search-results-heading" style={{ color: "#ffffff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: "1.15rem", textTransform: "uppercase", letterSpacing: "0.03em", textShadow: "-1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000, 0px 2px 5px rgba(0,0,0,0.95)" }}>
                      {t.resultsHdr || "Precedents"}
                    </h3>
                    {resultsEmpty ? (
                      <div className="search-empty-state" style={{ color: "#64748b", fontWeight: 500 }}>
                        {resultsMessage}
                      </div>
                    ) : (
                      <div className="ag-results-list search-results-list">
                        {hits.map((d) => (
                          <div key={d.id} className="ag-result-item search-result-card" onClick={() => openDocFromSearch(d)} style={{ cursor: "pointer" }}>
                            <div className="ag-result-title" style={{ color: "#0f172a", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: "clamp(1rem, 2vw, 1.2rem)", letterSpacing: "0.03em", textTransform: "uppercase" }}>
                              {d.title}
                            </div>
                            <div className="ag-result-summary" style={{ color: "#334155", fontSize: "0.95rem", lineHeight: 1.6, marginTop: 8 }}>
                              {stripHtml(d.summary || d.full_summary || "").slice(0, 220)}...
                            </div>
                            <div className="ag-result-meta" style={{ color: "#64748b", fontWeight: 600, fontSize: "0.82rem", display: "flex", gap: "6px 12px", flexWrap: "wrap", marginTop: 12 }}>
                              <span>⚖️ {d.court}</span>
                              <span>•</span>
                              <span>📅 {d.date}</span>
                              <span>•</span>
                              <span>🔑 {d.id}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
          </div>
        </main>

        {/* ═══════════════ MINI FOOTER ═══════════════ */}
        <footer className="ag-footer" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "40px 24px", marginTop: 64, position: "relative", zIndex: 2 }}>
          <div className="ag-footer-logo" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#ffffff", marginBottom: 12 }}>⚖️ Bharat Judicial Court Connect</div>
          <p className="ag-footer-sub" style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.5 }}>
            A prototype under the Bhashini initiative — Government of India.<br />
            Multilingual legal access for every Indian citizen.
          </p>
        </footer>
      </div>
    </>
  );
}
