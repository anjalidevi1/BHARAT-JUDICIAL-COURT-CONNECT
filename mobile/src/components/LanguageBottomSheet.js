/**
 * LanguageBottomSheet — Travel App style.
 * White sheet with soft shadow, pill-style language chips.
 */
import React, { useRef, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  Modal, Animated, TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BJCC_LANGUAGES } from '../constants/languages';

export default function LanguageBottomSheet({ visible, currentLang, onSelect, onClose }) {
  const insets = useSafeAreaInsets();
  const slideY = useRef(new Animated.Value(400)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideY, { toValue: 0, useNativeDriver: true, stiffness: 200, damping: 26 }),
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideY, { toValue: 400, duration: 200, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} onRequestClose={onClose} animationType="none">
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.backdrop, { opacity }]} />
      </TouchableWithoutFeedback>

      <Animated.View style={[styles.sheet, { transform: [{ translateY: slideY }], paddingBottom: insets.bottom + 16 }]}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Select Language</Text>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <Feather name="x" size={18} color="#667085" />
          </Pressable>
        </View>

        {/* Language grid */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.grid}>
          {BJCC_LANGUAGES.map((lang) => {
            const active = lang.code === currentLang;
            return (
              <Pressable
                key={lang.code}
                style={[styles.langChip, active && styles.langChipActive]}
                onPress={() => { onSelect(lang.code); onClose(); }}
              >
                <Text style={styles.langFlag}>{lang.flag || '🌐'}</Text>
                <View>
                  <Text style={[styles.langName, active && styles.langNameActive]}>{lang.native}</Text>
                  <Text style={styles.langSub}>{lang.label}</Text>
                </View>
                {active && (
                  <View style={styles.activeDot} />
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16,24,40,0.35)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 20,
    maxHeight: '75%',
    shadowColor: '#101828',
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: -4 },
    elevation: 16,
  },
  handle: {
    width: 40, height: 4,
    borderRadius: 999,
    backgroundColor: '#e4e7ec',
    alignSelf: 'center',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    color: '#101828',
    fontSize: 17,
    fontWeight: '700',
  },
  closeBtn: {
    width: 32, height: 32,
    borderRadius: 999,
    backgroundColor: '#f2f4f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    gap: 8,
    paddingBottom: 8,
  },
  langChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  langChipActive: {
    backgroundColor: '#f2f4f7',
    borderColor: '#101828',
  },
  langFlag: {
    fontSize: 24,
  },
  langName: {
    color: '#101828',
    fontSize: 15,
    fontWeight: '600',
  },
  langNameActive: {
    color: '#101828',
    fontWeight: '800',
  },
  langSub: {
    color: '#667085',
    fontSize: 12,
    marginTop: 1,
  },
  activeDot: {
    marginLeft: 'auto',
    width: 8, height: 8,
    borderRadius: 999,
    backgroundColor: '#101828',
  },
});
