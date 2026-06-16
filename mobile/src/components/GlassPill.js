/**
 * GlassPill — Dark streaming pill for tags/chips.
 */
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Radius } from '../theme';

export default function GlassPill({ label, active = false, onPress, style, small = false }) {
  return (
    <Pressable onPress={onPress} style={[
      styles.pill,
      small ? styles.small : styles.normal,
      active ? styles.active : styles.inactive,
      style,
    ]}>
      <Text style={[styles.text, small ? styles.smallText : styles.normalText, active && styles.activeText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { borderRadius: Radius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  normal: { paddingVertical: 8, paddingHorizontal: 16 },
  small: { paddingVertical: 5, paddingHorizontal: 12 },
  active: { backgroundColor: 'rgba(0,136,255,0.15)', borderColor: 'rgba(0,136,255,0.4)' },
  inactive: { backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.10)' },
  text: { color: '#94a3b8', fontWeight: '500' },
  activeText: { color: '#0088ff', fontWeight: '600' },
  normalText: { fontSize: 13 },
  smallText: { fontSize: 11 },
});
