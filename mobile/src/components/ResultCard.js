/**
 * ResultCard — Travel App style.
 * White card, ultra-rounded, soft shadow, dark text hierarchy.
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ResultCard({ item, onPress, onOpen }) {
  const title   = item?.title   || 'Untitled Case';
  const court   = item?.court   || '';
  const date    = item?.date    || '';
  const preview = String(item?.summary || item?.full_summary || '')
    .replace(/\s+/g, ' ').trim().slice(0, 160);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onOpen && onOpen(item)}
    >
      {/* Court badge */}
      {!!court && (
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{court}</Text>
          </View>
          {!!date && <Text style={styles.dateText}>{date}</Text>}
        </View>
      )}

      {/* Title */}
      <Text style={styles.title} numberOfLines={2}>{title}</Text>

      {/* Preview */}
      {!!preview && (
        <Text style={styles.preview} numberOfLines={3}>{preview}…</Text>
      )}

      {/* Open button */}
      <View
        style={styles.openBtn}
      >
        <Feather name="external-link" size={13} color="#ffffff" />
        <Text style={styles.openBtnText}>Open</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.06)',
    shadowColor: '#101828',
    shadowOpacity: 0.07,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.92,
    shadowOpacity: 0.04,
  },

  /* Court badge + date row */
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#f2f4f7',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    color: '#344054',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  dateText: {
    color: '#98a2b3',
    fontSize: 11,
  },

  /* Title */
  title: {
    color: '#101828',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
    lineHeight: 22,
  },

  /* Preview */
  preview: {
    color: '#667085',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },

  /* Open button */
  openBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#101828',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    shadowColor: '#101828',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  openBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});
