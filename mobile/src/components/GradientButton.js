/**
 * GradientButton — Travel App style.
 * Solid deep charcoal/black button (pill-shaped) with white text.
 * Uses a subtle gradient from #101828 → #344054.
 */
import React, { useRef } from 'react';
import {
  Pressable, Text, StyleSheet, ActivityIndicator, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function GradientButton({
  label, onPress, loading, small, style, disabled,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () =>
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30 }).start();
  const handlePressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start();

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={loading || disabled}
        style={({ pressed }) => [styles.btn, small && styles.btnSmall, pressed && styles.btnPressed]}
      >
        <LinearGradient
          colors={['#101828', '#344054']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, small && styles.gradientSmall]}
        >
          {loading
            ? <ActivityIndicator color="#fff" size="small" />
            : <Text style={[styles.label, small && styles.labelSmall]}>{label}</Text>
          }
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 999,
    overflow: 'hidden',
    shadowColor: '#101828',
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  btnSmall: {
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 4,
  },
  btnPressed: {
    opacity: 0.92,
  },
  gradient: {
    paddingVertical: 16,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientSmall: {
    paddingVertical: 11,
    paddingHorizontal: 20,
  },
  label: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  labelSmall: {
    fontSize: 13,
    letterSpacing: 0.2,
  },
});
