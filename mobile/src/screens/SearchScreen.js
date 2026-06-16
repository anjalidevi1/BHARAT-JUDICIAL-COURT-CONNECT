/**
 * SearchScreen — Case law search + Bharat Judicial Court tabs.
 * Clean white theme.
 */
import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, Pressable,
  ActivityIndicator, Alert, Modal, TouchableOpacity,
  TextInput, Image, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { searchCases, getKanoonFeed } from '../api/judicial';
import ResultCard from '../components/ResultCard';
import LanguageBottomSheet from '../components/LanguageBottomSheet';
import { LinearGradient } from 'expo-linear-gradient';
import { BJCC_LANGUAGES } from '../constants/languages';
import { getUser } from '../api/client';

const BLUE = '#0088ff';
const COURTS = [
  '',
  'Civil Dispute',
  'Criminal Offence',
  'Public Interest Litigation (PIL)',
  'Fundamental Rights',
  'Right to Privacy',
  'Taxation & GST',
  'Insolvency & Bankruptcy',
  'Arbitration & ADR',
  'Matrimonial & Divorce',
  'Succession & Wills',
  'Service & Pension',
  'Land Acquisition',
  'Real Estate (RERA)',
  'Cybercrime & IT Act',
  'Case File / FIR'
];
const EXAMPLE_QUERIES = [
  'Right to privacy Aadhaar',
  'Article 21 life liberty',
  'Jammu Kashmir special status',
  'Fundamental rights habeas corpus',
];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const nav = useNavigation();
  const { lang, t, setLang } = useLanguage();

  const [tab, setTab] = useState('search');
  const [query, setQuery] = useState('Aadhaar privacy');
  const [court, setCourt] = useState('Fundamental Rights');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [kanoonResults, setKanoonResults] = useState([]);
  const [kanoonLoading, setKanoonLoading] = useState(false);
  const [courtSheetVisible, setCourtSheetVisible] = useState(false);
  const [langSheetVisible, setLangSheetVisible] = useState(false);
  const [user, setUser] = useState(null);

  // ── In-memory cache: key = `${langCode}:${category}` → results array ──
  const cacheRef = useRef({});
  const preWarmDoneRef = useRef(false);

  const pageFade = React.useRef(new Animated.Value(0)).current;

  useFocusEffect(
    React.useCallback(() => {
      let active = true;
      const loadUser = async () => {
        const u = await getUser();
        if (active) setUser(u);
      };
      loadUser();

      // Trigger gorgeous fade in
      pageFade.setValue(0);
      Animated.timing(pageFade, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }).start();

      return () => { active = false; };
    }, [pageFade])
  );

  const langObj = BJCC_LANGUAGES.find(item => item.code === lang) || BJCC_LANGUAGES[0];
  const langName = langObj.native || langObj.label;

  const langRef    = useRef(lang);
  const queryRef   = useRef(query);
  const courtRef   = useRef(court);
  const tabRef     = useRef(tab);
  const resultsLenRef = useRef(0);

  useEffect(() => { langRef.current  = lang;           }, [lang]);
  useEffect(() => { queryRef.current = query;          }, [query]);
  useEffect(() => { courtRef.current = court;          }, [court]);
  useEffect(() => { tabRef.current   = tab;            }, [tab]);
  useEffect(() => { resultsLenRef.current = results.length; }, [results]);

  // ── Cache-aware search ──────────────────────────────────────────────
  const doSearch = useCallback(async (q, c, langCode, limitVal = 20) => {
    const searchQ    = q        ?? queryRef.current;
    const searchC    = c        ?? courtRef.current;
    const searchLang = langCode ?? langRef.current;
    if (!searchQ.trim() && !searchC) return;

    // Check cache first — serve with a minor transition delay so loading is visible
    const cacheKey = `${searchLang}:${searchC || ''}|${searchQ || ''}`;
    if (cacheRef.current[cacheKey]) {
      setLoading(true);
      setResults([]);
      await new Promise(r => setTimeout(r, 450));
      setResults(cacheRef.current[cacheKey]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setResults([]);
    try {
      const data = await searchCases({ q: searchQ, court: searchC, lang: searchLang, limit: limitVal });
      const res = data?.results || data || [];
      cacheRef.current[cacheKey] = res; // store in cache for next time
      setResults(res);
    } catch (err) {
      Alert.alert('Search Error', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Background pre-warm all 15 categories silently on mount ────────
  const preWarmAllCategories = useCallback(async (langCode) => {
    if (preWarmDoneRef.current) return;
    preWarmDoneRef.current = true;
    const categoriesToWarm = COURTS.filter(c => c !== '');
    // Stagger requests slightly to avoid hammering the server
    for (const category of categoriesToWarm) {
      const cacheKey = `${langCode}:${category}|${category}`;
      if (cacheRef.current[cacheKey]) continue; // already cached
      try {
        const data = await searchCases({ q: category, court: category, lang: langCode, limit: 10 });
        const res = data?.results || data || [];
        if (res.length > 0) {
          cacheRef.current[cacheKey] = res;
        }
      } catch (_) {
        // silent — pre-warm failures don't affect UX
      }
      // Small delay between requests to be kind to the server
      await new Promise(r => setTimeout(r, 300));
    }
  }, []);

  const doKanoonRefresh = useCallback(async (langCode) => {
    const searchLang = langCode ?? langRef.current;
    setKanoonLoading(true);
    try {
      const data = await getKanoonFeed(searchLang);
      setKanoonResults(data?.results || data || []);
    } catch (err) {
      Alert.alert('Refresh Error', err.message);
    } finally {
      setKanoonLoading(false);
    }
  }, []);

  // On mount: load initial results + silently pre-warm all categories
  useEffect(() => {
    const init = async () => {
      await doSearch('Aadhaar privacy', 'Fundamental Rights', 'en');
      // Pre-warm in background after initial load
      preWarmAllCategories('en');
    };
    init();
  }, []);

  useEffect(() => {
    if (tab === 'kanoon' && kanoonResults.length === 0) {
      doKanoonRefresh(langRef.current);
    }
  }, [tab]);

  // When language changes, reset cache and re-warm for new language
  useEffect(() => {
    preWarmDoneRef.current = false;
    cacheRef.current = {};
    if (tabRef.current === 'search' && resultsLenRef.current > 0) {
      doSearch(queryRef.current, courtRef.current, lang);
    } else if (tabRef.current === 'kanoon') {
      doKanoonRefresh(lang);
    }
    preWarmAllCategories(lang);
  }, [lang]);

  const handleLoadExamples = () => {
    const q = EXAMPLE_QUERIES[Math.floor(Math.random() * EXAMPLE_QUERIES.length)];
    setQuery(q);
    doSearch(q, court, lang);
  };

  const handleOpenCase = (item) => {
    nav.navigate('CaseDetail', { caseId: item.doc_id || item.id, lang, caseItem: item });
  };

  return (
    <Animated.View style={{ flex: 1, opacity: pageFade }}>
      <LinearGradient
        colors={['#DDD6FE', '#EDE9FE', '#A7F3D0', '#ECFDF5', '#F0FDF4']}
        locations={[0, 0.40, 0.55, 0.80, 1.0]}
        style={styles.rootGradient}
      >
      <Image
        source={require('../../assets/hall-of-justice.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
        opacity={0.16}
      />
      <View style={[styles.root, { paddingTop: insets.top + 12 }]}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.welcomeCol}>
            <Text style={styles.welcomeTitle}>
              Hi, {user?.name || 'Guest'} 👋
            </Text>
            <Text style={styles.welcomeSub} numberOfLines={1}>
              Explore the bharat judicial
            </Text>
          </View>
          <Pressable style={styles.langButton} onPress={() => setLangSheetVisible(true)}>
            <Feather name="globe" size={12} color="#1850B4" style={{ marginRight: 2 }} />
            <Text style={styles.langText}>{langName}</Text>
            <Feather name="chevron-down" size={12} color="#1850B4" style={{ marginLeft: 2 }} />
          </Pressable>
        </View>

      {/* ── Tab switcher ── */}
      <View style={styles.tabRow}>
        {[
          { key: 'search',  label: '🔍  Search' },
          { key: 'kanoon',  label: '📰  Bharat Judicial' },
        ].map(tb => (
          <Pressable
            key={tb.key}
            style={[styles.tabBtn, tab === tb.key && styles.tabBtnActive]}
            onPress={() => setTab(tb.key)}
          >
            <Text style={[styles.tabBtnText, tab === tb.key && styles.tabBtnTextActive]}>
              {tb.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* ── SEARCH TAB ── */}
      {tab === 'search' && (
        <View style={styles.flex}>
          {/* Search input */}
          <View style={styles.inputRow}>
            <Feather name="search" size={16} color="#AABBD4" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={query}
              onChangeText={setQuery}
              placeholder={t.askPlaceholder || 'Search case law…'}
              placeholderTextColor="#C0CEDF"
              returnKeyType="search"
              onSubmitEditing={() => doSearch(query, court, lang)}
              autoCapitalize="none"
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')}>
                <Feather name="x" size={15} color="#AABBD4" />
              </Pressable>
            )}
          </View>

          {/* Court filter */}
          <Pressable style={styles.courtPicker} onPress={() => setCourtSheetVisible(true)}>
            <Feather name="filter" size={14} color="#7283A4" />
            <Text style={styles.courtPickerText}>{court || 'All Categories'}</Text>
            <Feather name="chevron-down" size={13} color="#AABBD4" />
          </Pressable>

          {/* Action buttons */}
          <View style={styles.btnRow}>
            <Pressable
              style={styles.searchBtn}
              onPress={() => doSearch(query, court, lang)}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color="#FFF" size="small" />
                : <Text style={styles.searchBtnText}>Search</Text>
              }
            </Pressable>
            <Pressable style={styles.examplesBtn} onPress={handleLoadExamples}>
              <Text style={styles.examplesBtnText}>Examples</Text>
            </Pressable>
          </View>

          {/* Results */}
          {loading ? (
            <ActivityIndicator color={BLUE} style={{ marginTop: 40 }} />
          ) : results.length > 0 ? (
            <FlatList
              data={results}
              keyExtractor={(item, i) => String(item.doc_id || item.id || i)}
              renderItem={({ item }) => (
                <ResultCard item={item} lang={lang} onOpen={handleOpenCase} t={t} />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 120 }}
            />
          ) : (
            <View style={styles.emptyState}>
              <Feather name="search" size={40} color="#D0DDEF" />
              <Text style={styles.emptyText}>{t.searchTitle || 'Search case law'}</Text>
              <Text style={styles.emptyMuted}>Enter a query above and tap Search</Text>
            </View>
          )}
        </View>
      )}

      {/* ── KANOON TAB ── */}
      {tab === 'kanoon' && (
        <View style={styles.flex}>
          <View style={styles.kanoonHeader}>
            <Text style={styles.kanoonTitle}>{t.kanoonTitle || 'Bharat Judicial Court'}</Text>
            <Pressable onPress={() => doKanoonRefresh(langRef.current)} style={styles.refreshBtn}>
              {kanoonLoading
                ? <ActivityIndicator size="small" color={BLUE} />
                : <>
                    <Feather name="refresh-cw" size={13} color={BLUE} />
                    <Text style={styles.refreshText}>{t.kanoonRefresh || 'Refresh'}</Text>
                  </>
              }
            </Pressable>
          </View>

          {kanoonResults.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="file-text" size={40} color="#D0DDEF" />
              <Text style={styles.emptyText}>{t.kanoonEmpty || 'No cases loaded.'}</Text>
              <Pressable style={styles.examplesBtn} onPress={() => doKanoonRefresh(langRef.current)}>
                <Text style={styles.examplesBtnText}>{t.kanoonRefresh || 'Refresh'}</Text>
              </Pressable>
            </View>
          ) : (
            <FlatList
              data={kanoonResults}
              keyExtractor={(item, i) => String(item.doc_id || item.id || i)}
              renderItem={({ item }) => (
                <ResultCard item={item} lang={lang} onOpen={handleOpenCase} t={t} />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 120 }}
            />
          )}
        </View>
      )}

      {/* ── Court picker modal ── */}
      <Modal visible={courtSheetVisible} animationType="fade" transparent onRequestClose={() => setCourtSheetVisible(false)}>
        <View style={styles.courtOverlay}>
          <TouchableOpacity style={styles.courtBackdrop} onPress={() => setCourtSheetVisible(false)} />
          <View style={styles.courtSheet}>
            <Text style={styles.courtSheetTitle}>Select Legal Category</Text>
            {COURTS.map((c, i) => (
              <Pressable
                key={i}
                style={styles.courtItem}
                onPress={() => {
                  setCourt(c);
                  setCourtSheetVisible(false);
                  if (c) {
                    setQuery(c);
                    doSearch(c, c, langRef.current, 4);
                  }
                }}
              >
                <Text style={[styles.courtItemText, court === c && styles.courtItemActive]}>
                  {c || 'All Categories'}
                </Text>
                {court === c && <Feather name="check" size={16} color={BLUE} />}
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>

      {/* ── Language bottom sheet ── */}
      <LanguageBottomSheet
        visible={langSheetVisible}
        onClose={() => setLangSheetVisible(false)}
        onSelect={(code) => { setLang(code); setLangSheetVisible(false); }}
        selectedLang={lang}
      />
      </View>
    </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  rootGradient: { flex: 1, width: '100%', height: '100%' },
  root: { flex: 1, backgroundColor: 'transparent', paddingHorizontal: 20 },
  flex: { flex: 1 },

  /* ── Header ── */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeCol: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 2,
    flex: 1,
    paddingRight: 12,
  },
  welcomeTitle: {
    color: '#101828',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  welcomeSub: {
    color: '#667085',
    fontSize: 12.5,
    fontWeight: '500',
  },
  langButton: {
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.08)',
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    shadowColor: '#101828',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  langText: { color: '#101828', fontSize: 12, fontWeight: '600' },

  /* ── Tabs ── */
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#f2f4f7',
    borderRadius: 999, padding: 4,
    marginBottom: 16, gap: 4,
  },
  tabBtn: {
    flex: 1, paddingVertical: 9, borderRadius: 999, alignItems: 'center',
  },
  tabBtnActive: { backgroundColor: '#101828', shadowColor: '#101828', shadowOpacity: 0.15, shadowRadius: 8, elevation: 4 },
  tabBtnText: { color: '#667085', fontSize: 13, fontWeight: '500' },
  tabBtnTextActive: { color: '#ffffff', fontWeight: '700' },

  /* ── Search input ── */
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(16,24,40,0.08)',
    borderRadius: 18, paddingHorizontal: 16, paddingVertical: 11,
    marginBottom: 10, backgroundColor: '#ffffff',
    shadowColor: '#101828', shadowOpacity: 0.06,
    shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 14, color: '#101828' },

  /* ── Court picker ── */
  courtPicker: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderColor: 'rgba(16,24,40,0.08)',
    borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10,
    marginBottom: 10, backgroundColor: '#ffffff',
  },
  courtPickerText: { color: '#667085', fontSize: 13, flex: 1 },

  /* ── Buttons ── */
  btnRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  searchBtn: {
    flex: 2, backgroundColor: '#101828', borderRadius: 999,
    paddingVertical: 13, alignItems: 'center',
    shadowColor: '#101828', shadowOpacity: 0.25, shadowRadius: 12, elevation: 6,
  },
  searchBtnText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  examplesBtn: {
    flex: 1, borderWidth: 1, borderColor: 'rgba(16,24,40,0.12)',
    borderRadius: 999, paddingVertical: 13, alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  examplesBtnText: { color: '#101828', fontWeight: '600', fontSize: 13 },

  /* ── Empty state ── */
  emptyState: {
    flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 60,
  },
  emptyText: { color: '#667085', fontSize: 15, fontWeight: '600' },
  emptyMuted: { color: '#98a2b3', fontSize: 13, textAlign: 'center' },

  /* ── Kanoon header ── */
  kanoonHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 14,
  },
  kanoonTitle: { color: '#101828', fontSize: 15, fontWeight: '700' },
  refreshBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderWidth: 1, borderColor: 'rgba(16,24,40,0.10)', backgroundColor: '#f2f4f7',
    borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6,
  },
  refreshText: { color: BLUE, fontSize: 12, fontWeight: '600' },

  /* ── Court modal ── */
  courtOverlay: { flex: 1, justifyContent: 'center', paddingHorizontal: 32 },
  courtBackdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  courtSheet: {
    backgroundColor: '#ffffff', borderRadius: 28,
    padding: 20, elevation: 12,
    shadowColor: '#101828', shadowOpacity: 0.12, shadowRadius: 24,
  },
  courtSheetTitle: {
    color: '#98a2b3', fontSize: 11, fontWeight: '700',
    letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 12,
  },
  courtItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#f2f4f7',
  },
  courtItemText: { color: '#101828', fontSize: 14 },
  courtItemActive: { color: '#101828', fontWeight: '700' },
});
