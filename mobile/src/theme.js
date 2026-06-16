/**
 * theme.js — Travel App aesthetic (Dribbble-inspired)
 * Clean, light, airy with bold black accents and ultra-rounded cards.
 */

// ── Core palette ───────────────────────────────────────────────
export const Colors = {
  // Backgrounds
  bg:             '#f4f6f8',   // off-white cool grey
  bgSecondary:    '#ffffff',   // pure white surfaces
  bgCard:         '#ffffff',
  bgInput:        '#f2f4f7',   // muted grey for inputs
  bgInputBorder:  'transparent',
  bgCardBorder:   'transparent',

  // Primaries — charcoal/black like travel app CTAs
  primary:        '#101828',
  primarySoft:    'rgba(16,24,40,0.08)',

  // Text
  text:           '#101828',   // deep black for headings
  textPrimary:    '#101828',
  textSecondary:  '#667085',   // slate gray subtitles
  textMuted:      '#98a2b3',   // even lighter for placeholders

  // Accents
  accent:         '#101828',   // uses black as accent
  accentSoft:     '#344054',
  accentBtnBg:    '#f2f4f7',
  accentBtnBorder:'rgba(16,24,40,0.08)',

  // Gradients (subtle)
  brandStart:     '#101828',
  brandMid:       '#344054',
  brandEnd:       '#475467',

  // Chat / AI
  botMsgColor:    '#101828',
  userMsgBg:      '#101828',
  botMsgBg:       '#f2f4f7',

  // Borders & dividers
  border:         'rgba(16,24,40,0.08)',
  divider:        '#f2f4f7',
};

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32,
};

export const Radius = {
  xs: 8,
  sm: 14,
  md: 24,    // ultra-rounded cards
  lg: 32,
  pill: 999,
};

// LinearGradient arrays
export const BG_GRADIENT      = ['#f4f6f8', '#eef0f3'];
export const PRIMARY_GRADIENT = ['#101828', '#344054'];
export const CARD_GRADIENT    = ['#ffffff', '#f9fafb'];
