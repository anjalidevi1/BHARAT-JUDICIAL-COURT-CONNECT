/**
 * GlassCard — Travel App aesthetic.
 * Pure white card with ultra-rounded corners and soft shadow.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function GlassCard({ children, style, ...props }) {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.06)',
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
});
