/**
 * FloatingTabBar — EXACT Travel App (Dribbble #24911825) replica with capsule active indicator.
 *
 * ✦ WHITE floating pill (not dark)
 * ✦ Active tab: solid BLACK capsule/pill backdrop + white icon & label
 * ✦ Inactive tabs: muted gray outline icon, no label
 * ✦ Only active tab shows label
 * ✦ Pill floats with soft shadow, inset from screen edges
 */
import React, { useRef, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  Animated, Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');
const N = 3;
const PILL_H = 64;
const TAB_W = (W - 48) / N;   // pill is inset 24px each side

const TABS = [
  { name: 'HomeTab',    icon: 'home',   label: 'Home'    },
  { name: 'SearchTab',  icon: 'search', label: 'Search'  },
  { name: 'ProfileTab', icon: 'user',   label: 'Profile' },
];

export default function FloatingTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();

  // Animated X of the sliding black capsule
  const indicatorX = useRef(new Animated.Value(state.index * TAB_W)).current;

  useEffect(() => {
    Animated.spring(indicatorX, {
      toValue: state.index * TAB_W,
      useNativeDriver: true,
      stiffness: 220,
      damping: 26,
      mass: 1,
    }).start();
  }, [state.index]);

  return (
    <View style={[styles.wrapper, { bottom: 34 }]}>

      {/* ── Sliding black capsule/pill (active indicator) ── */}
      <Animated.View
        pointerEvents="none"
        style={[styles.activeIndicator, { transform: [{ translateX: indicatorX }] }]}
      />

      {/* ── Tab buttons ── */}
      {TABS.map((tab, index) => {
        const focused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: state.routes[index]?.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(tab.name);
          }
        };

        return (
          <Pressable
            key={tab.name}
            onPress={onPress}
            style={[styles.tab, { width: TAB_W }]}
            android_ripple={null}
          >
            <View style={styles.tabInner}>
              <Feather
                name={tab.icon}
                size={18}
                color={focused ? '#ffffff' : '#98a2b3'}
                strokeWidth={focused ? 2.5 : 1.5}
              />
              {focused && (
                <Text style={styles.label}>{tab.label}</Text>
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const INDICATOR_H = PILL_H - 16;  // slightly smaller than pill height for inset look

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 24,
    right: 24,
    height: PILL_H,
    backgroundColor: '#ffffff',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    // Soft diffused shadow — travel app style
    shadowColor: '#101828',
    shadowOpacity: 0.14,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },

  /* Black sliding capsule indicator — fits icon and text perfectly */
  activeIndicator: {
    position: 'absolute',
    top: (PILL_H - INDICATOR_H) / 2,
    left: 8,
    width: TAB_W - 16,
    height: INDICATOR_H,
    borderRadius: 16,
    backgroundColor: '#101828',
    zIndex: 0,
  },

  tab: {
    height: PILL_H,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 8,
  },
  label: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
