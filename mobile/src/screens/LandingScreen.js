import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
  Image,
  ImageBackground,
  PanResponder,
  LayoutAnimation,
  Platform,
  UIManager,
  Animated,
} from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { BJCC_LANGUAGES } from '../constants/languages';
import LanguageBottomSheet from '../components/LanguageBottomSheet';
import { getUser } from '../api/client';

const { width } = Dimensions.get('window');
const CAROUSEL_CARD_WIDTH = width * 0.76;

export default function LandingScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { lang, setLang, t } = useLanguage();
  const [langSheetVisible, setLangSheetVisible] = useState(false);
  const [user, setUser] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const LEGAL_QUOTES = [
    '“Justice delayed is justice denied.” — William Ewart Gladstone',
    '“The judiciary is the guardian of the Constitution.” — B. R. Ambedkar',
    '“Law should not sit limply, while those who defy it go free.” — P. N. Bhagwati',
    '“A judge must be independent and fearless in delivering justice.” — H. R. Khanna',
    '“The Constitution is not a mere lawyer’s document, it is a vehicle of life.” — B. R. Ambedkar',
  ];
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quoteOpacity = React.useRef(new Animated.Value(1)).current;

  const cardAnims = React.useRef(
    [0, 1, 2, 3].map((_, i) => ({
      opacity: new Animated.Value(i === 0 ? 1 : i === 1 || i === 3 ? 0.6 : 0),
      scale: new Animated.Value(i === 0 ? 1 : i === 1 || i === 3 ? 0.88 : 0.8),
      translateX: new Animated.Value(i === 0 ? 0 : i === 1 ? width * 0.44 : i === 3 ? -width * 0.44 : 0),
    }))
  ).current;

  const getCardZIndex = (index) => {
    const diff = (index - activeIndex + 4) % 4;
    if (diff === 0) return 10;
    if (diff === 1) return 5;
    if (diff === 3) return 4;
    return 1;
  };

  const changeActiveIndex = (nextIndex) => {
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const animations = [0, 1, 2, 3].map((index) => {
      const diff = (index - activeIndex + 4) % 4;

      let targetOpacity = 0;
      let targetScale = 0.8;
      let targetTranslateX = 0;

      if (diff === 0) {
        targetOpacity = 1;
        targetScale = 1.0;
        targetTranslateX = 0;
      } else if (diff === 1) {
        targetOpacity = 0.6;
        targetScale = 0.88;
        targetTranslateX = width * 0.44;
      } else if (diff === 3) {
        targetOpacity = 0.6;
        targetScale = 0.88;
        targetTranslateX = -width * 0.44;
      }

      return Animated.parallel([
        Animated.timing(cardAnims[index].opacity, {
          toValue: targetOpacity,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(cardAnims[index].scale, {
          toValue: targetScale,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(cardAnims[index].translateX, {
          toValue: targetTranslateX,
          duration: 400,
          useNativeDriver: true,
        }),
      ]);
    });

    Animated.parallel(animations).start();
  }, [activeIndex]);

  const panResponder = React.useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > 15 && Math.abs(gestureState.dy) < 25;
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx < -40) {
          // Swipe left -> Next card!
          setActiveIndex(prev => (prev + 1) % 4);
        } else if (gestureState.dx > 40) {
          // Swipe right -> Prev card!
          setActiveIndex(prev => (prev - 1 + 4) % 4);
        }
      },
    })
  ).current;

  // Auto-play loop: advances activeIndex every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(timer);
  }, [activeIndex]);

  // Auto-play quotes loop: advances quoteIndex every 4.5 seconds with a beautiful native fade transition
  useEffect(() => {
    const quoteTimer = setInterval(() => {
      Animated.timing(quoteOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        setQuoteIndex((prev) => (prev + 1) % LEGAL_QUOTES.length);
        Animated.timing(quoteOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();
      });
    }, 3000);

    return () => clearInterval(quoteTimer);
  }, []);

  const pageFade = React.useRef(new Animated.Value(0)).current;

  useFocusEffect(
    React.useCallback(() => {
      let active = true;
      const loadUser = async () => {
        const u = await getUser();
        if (active) setUser(u);
      };
      loadUser();

      // Soft fade in transition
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

  // Feature cards using translated strings from context
  const FEATURE_CARDS = [
    {
      key: t.featureTitle1 || 'Multilingual Justice',
      desc: t.featureDesc1 || 'Access judgments in English, Hindi and across 22 languages.',
      icon: 'globe',
      target: 'SearchTab',
      bgImage: require('../../assets/multilingual-justice.png'),
    },
    {
      key: t.featureTitle2 || 'Judicial Search',
      desc: t.featureDesc2 || 'Search Supreme Court, High Court and subordinate court cases.',
      icon: 'shield',
      target: 'SearchTab',
      bgImage: require('../../assets/judicial-search.png'),
    },
    {
      key: t.featureTitle4 || 'Voice First UX',
      desc: t.featureDesc4 || 'Speak your query in your preferred Indian language.',
      icon: 'mic',
      target: 'SearchTab',
      bgImage: require('../../assets/voice-ux.png'),
    },
    {
      key: t.featureTitle3 || 'Legal Assistant',
      desc: t.featureDesc3 || 'Get plain-language legal help and quick summaries.',
      icon: 'message-circle',
      target: 'ProfileTab',
      bgImage: require('../../assets/ai-lawyer.png'),
    },
  ];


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
      <ScrollView
        style={styles.root}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 12, paddingBottom: 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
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
            <Feather name="globe" size={12} color="#1850B4" />
            <Text style={styles.langText}>{langName}</Text>
            <Feather name="chevron-down" size={12} color="#1850B4" />
          </Pressable>
        </View>

        {/* ── Hero Box ── */}
        <ImageBackground
          source={require('../../assets/court-connect-bg.jpg')}
          style={styles.heroBox}
          imageStyle={{ borderRadius: 32, resizeMode: 'cover' }}
        >
          <LinearGradient
            colors={['rgba(16,24,40,0.5)', 'rgba(16,24,40,0.85)']}
            style={styles.heroBgOverlay}
          >
            {/* Red notification dot top-right */}
            <View style={styles.notifDot} />

            {/* Powered badge */}
            <View style={styles.poweredBadge}>
              <View style={styles.powerDot} />
              <Text style={styles.poweredText} numberOfLines={1}>
                {t.badgePoweredBy || 'POWERED BY BHASHINI · GOVT OF INDIA'}
              </Text>
            </View>

            {/* Title — single straight line */}
            <Text style={styles.heroTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.65}>
              {(t.hdrTitle || 'Bharat Judicial Court Connect').toUpperCase()}
            </Text>

            {/* Subtitle */}
            <Text style={styles.heroSubtitle}>
              {t.whySub || 'A multilingual legal platform bridging citizens and the Indian judiciary through a full stack translation and voice system.'}
            </Text>

            {/* Search Case Law — full-width CTA button */}
            <Pressable
              style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaButtonPressed]}
              onPress={() => navigation.navigate('SearchTab')}
            >
              <LinearGradient
                colors={['#ffffff', '#f2f4f7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ctaButtonGrad}
              >
                <Text style={[styles.ctaButtonText, { color: '#101828' }]}>
                  ⚖  {t.heroCtaSearch || 'Search Case Law'}
                </Text>
                <Feather name="arrow-right" size={16} color="#101828" />
              </LinearGradient>
            </Pressable>
          </LinearGradient>
        </ImageBackground>

        {/* ── Quote Strip ── */}
        <View style={styles.quoteStrip}>
          <Animated.Text style={[styles.quoteText, { opacity: quoteOpacity }]}>
            {LEGAL_QUOTES[quoteIndex]}
          </Animated.Text>
        </View>

        {/* ── Tagline ── */}
        <Text style={styles.whyTitle}>
          {t.whyTitle || 'Justice in every Indian language.'}
        </Text>

        {/* ── Feature Cards Stack Deck ── */}
        <View style={styles.stackContainer} {...panResponder.panHandlers}>
          {FEATURE_CARDS.map((card, idx) => {
            const diff = (idx - activeIndex + 4) % 4;
            const cardContent = (
              <>
                <Text style={[styles.featureTitle, card.bgImage && { color: '#ffffff' }]} numberOfLines={1}>{card.key}</Text>
                <Text style={[styles.featureDesc, card.bgImage && { color: 'rgba(255,255,255,0.85)' }]} numberOfLines={6}>{card.desc}</Text>
              </>
            );

            return (
              <Animated.View
                key={card.key}
                style={[
                  styles.stackCard,
                  {
                    zIndex: getCardZIndex(idx),
                    opacity: cardAnims[idx].opacity,
                    transform: [
                      { scale: cardAnims[idx].scale },
                      { translateX: cardAnims[idx].translateX },
                    ],
                  },
                  card.bgImage && { padding: 0, overflow: 'hidden' }
                ]}
              >
                <Pressable
                  style={styles.cardPressable}
                  onPress={() => {
                    if (diff === 0) {
                      if (card.target) {
                        navigation.navigate(card.target);
                      }
                    } else if (diff === 1) {
                      changeActiveIndex((activeIndex + 1) % 4);
                    } else if (diff === 3) {
                      changeActiveIndex((activeIndex - 1 + 4) % 4);
                    }
                  }}
                >
                  {card.bgImage ? (
                    <ImageBackground
                      source={card.bgImage}
                      style={styles.cardBgImage}
                      imageStyle={{ borderRadius: 32 }}
                    >
                      <LinearGradient
                        colors={['rgba(16,24,40,0.5)', 'rgba(16,24,40,0.85)']}
                        style={styles.cardBgOverlay}
                      >
                        {cardContent}
                      </LinearGradient>
                    </ImageBackground>
                  ) : (
                    <View style={styles.cardContentInner}>
                      {cardContent}
                    </View>
                  )}
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </ScrollView>

      {/* Language bottom sheet */}
      <LanguageBottomSheet
        visible={langSheetVisible}
        onClose={() => setLangSheetVisible(false)}
        onSelect={setLang}
        selectedLang={lang}
      />
    </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  /* ── Core layout ── */
  rootGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  root: { flex: 1, backgroundColor: 'transparent' },
  content: { paddingHorizontal: 20 },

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

  /* ── Hero Box ── */
  heroBox: {
    width: width * 0.88,
    height: 300,
    borderRadius: 32,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.06)',
    backgroundColor: '#ffffff',
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
    alignSelf: 'center',
    padding: 0,
  },
  heroBgOverlay: {
    width: '100%',
    height: '100%',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  poweredBadge: {
    alignSelf: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: '90%',
  },
  powerDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  poweredText: { color: '#ffffff', fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },

  heroTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  heroSubtitle: {
    color: '#ffffff',
    fontSize: 12.5,
    lineHeight: 19,
    marginBottom: 14,
    textAlign: 'center',
  },

  scaleWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  logoImageLarge: { width: 60, height: 60, tintColor: '#101828' },

  /* Search bar inside hero */
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f4f7',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.08)',
    paddingLeft: 14,
    overflow: 'hidden',
    height: 48,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#101828',
    paddingVertical: 0,
  },
  searchBtn: {
    height: 48,
    width: 48,
    overflow: 'hidden',
  },
  searchBtnGrad: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── CTA Button ── */
  ctaButton: {
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 12,
  },
  ctaButtonPressed: {
    opacity: 0.85,
  },
  ctaButtonGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 8,
    borderRadius: 999,
    shadowColor: '#101828',
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  /* ── Quote Strip ── */
  quoteStrip: {
    width: width * 0.88,
    alignSelf: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 32,
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginBottom: 20,
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.06)',
  },
  quoteText: {
    color: '#475467',
    fontSize: 13,
    fontStyle: 'normal',
    lineHeight: 20,
    textAlign: 'center',
  },

  /* ── Why BJCC ── */
  whyLabel: {
    color: '#101828',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
    alignSelf: 'center',
  },
  whyTitle: {
    color: '#101828',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 28,
    alignSelf: 'center',
  },
  stackContainer: {
    height: 330,
    marginTop: 2,
    marginBottom: 12,
    position: 'relative',
    width: width,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  stackCard: {
    position: 'absolute',
    width: width * 0.88,
    height: 300,
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.06)',
    borderRadius: 32,
    backgroundColor: '#ffffff',
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3,
    justifyContent: 'center',
  },
  featureCardPressed: {
    opacity: 0.85,
  },
  cardTop: {
    flex: 1,
  },
  featureIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: 'rgba(24,80,180,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    color: '#101828',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  featureDesc: {
    color: '#667085',
    fontSize: 14.5,
    lineHeight: 22,
  },
  cardPressable: {
    width: '100%',
    height: '100%',
  },
  cardContentInner: {
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 32,
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
  },
  cardBgImage: {
    width: '100%',
    height: '100%',
  },
  cardBgOverlay: {
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 32,
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
  },
  cardBottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#101828',
    borderRadius: 999,
    height: 38,
    paddingHorizontal: 12,
    width: '100%',
    marginTop: 10,
  },
  cardBottomText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  cardBottomCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
