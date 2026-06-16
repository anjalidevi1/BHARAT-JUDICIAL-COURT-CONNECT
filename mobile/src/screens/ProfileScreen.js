/**
 * ProfileScreen — user info, language selector, logout, app info.
 */
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, Alert, TouchableOpacity, Image,
  Modal, TextInput, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import LanguageBottomSheet from '../components/LanguageBottomSheet';
import { BJCC_LANGUAGES } from '../constants/languages';
import { getUser, setUser as saveUserCache } from '../api/client';
import { LinearGradient } from 'expo-linear-gradient';

const BLUE = '#0088ff';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const nav = useNavigation();
  const { lang, t, setLang } = useLanguage();
  const [langSheetVisible, setLangSheetVisible] = useState(false);
  const [user, setUser] = useState(null);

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

  const getInitials = (nameStr) => {
    if (!nameStr) return 'GU';
    const parts = nameStr.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };
  const initials = getInitials(user?.name);

  const getFirstName = (nameStr) => {
    if (!nameStr) return 'Guest';
    const parts = nameStr.trim().split(/\s+/);
    return parts[0];
  };
  const firstName = getFirstName(user?.name);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPassword, setEditPassword] = useState('••••••');

  const openEditModal = () => {
    setEditName(user?.name || '');
    setEditEmail(user?.email || '');
    setEditPassword('••••••');
    setEditModalVisible(true);
  };

  const handleSaveChanges = async () => {
    if (!editName.trim()) {
      Alert.alert('Error', 'Full name cannot be empty.');
      return;
    }
    const updated = {
      ...user,
      name: editName.trim(),
      email: editEmail.trim(),
    };
    await saveUserCache(updated);
    setUser(updated);
    setEditModalVisible(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await SecureStore.deleteItemAsync('bjcc_token');
            nav.reset({ index: 0, routes: [{ name: 'Login' }] });
          },
        },
      ]
    );
  };

  const currentLangObj = BJCC_LANGUAGES.find(l => l.code === lang) || BJCC_LANGUAGES[0];

  const profileItems = [
    { icon: 'user', label: 'Edit profile', onPress: openEditModal },
    { icon: 'lock', label: 'Reset password', onPress: () => Alert.alert('Reset Password', 'A reset password link has been sent to your email.') },
    { icon: 'link', label: 'Linked accounts', onPress: () => Alert.alert('Linked Accounts', 'Linked accounts feature is coming soon.') },
  ];

  const notificationItems = [
    { icon: 'bell', label: 'Push notifications', onPress: () => Alert.alert('Notifications', 'Push notifications enabled.') },
    { icon: 'mail', label: 'Email and SMS notifications', onPress: () => Alert.alert('Notifications', 'Email & SMS notifications configured.') },
  ];

  const appItems = [
    {
      icon: 'globe',
      label: t.profileLanguage || 'Language',
      value: currentLangObj.native + ' — ' + currentLangObj.label,
      onPress: () => setLangSheetVisible(true),
    },
    {
      icon: 'book-open',
      label: 'Browse Judgments',
      value: 'Search case law',
      onPress: () => nav.navigate('SearchTab'),
    },
    {
      icon: 'server',
      label: 'Server Config',
      value: 'Change when switching networks',
      onPress: () => nav.navigate('ServerConfig'),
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
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 20, paddingBottom: 120 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Profile Hero ── */}
        <View style={styles.heroSection}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
          </View>
          <Text style={styles.name}>Hi, {firstName} 👋</Text>
          <Text style={styles.sub}>BJCC — Bharat Judicial Court Connect</Text>
        </View>

        {/* ── Profile Group ── */}
        <View style={styles.sectionLabel}>
          <Text style={styles.sectionLabelText}>PROFILE</Text>
        </View>
        <View style={styles.menuCard}>
          {profileItems.map((item, i) => (
            <React.Fragment key={i}>
              <TouchableOpacity style={styles.menuItem} onPress={item.onPress} activeOpacity={0.7}>
                <View style={styles.menuIconWrap}>
                  <Feather name={item.icon} size={18} color="#1850B4" />
                </View>
                <View style={styles.menuTextWrap}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                </View>
                <Feather name="chevron-right" size={16} color="#AABBD4" />
              </TouchableOpacity>
              {i < profileItems.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        {/* ── Notifications Group ── */}
        <View style={styles.sectionLabel}>
          <Text style={styles.sectionLabelText}>NOTIFICATIONS</Text>
        </View>
        <View style={styles.menuCard}>
          {notificationItems.map((item, i) => (
            <React.Fragment key={i}>
              <TouchableOpacity style={styles.menuItem} onPress={item.onPress} activeOpacity={0.7}>
                <View style={styles.menuIconWrap}>
                  <Feather name={item.icon} size={18} color="#1850B4" />
                </View>
                <View style={styles.menuTextWrap}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                </View>
                <Feather name="chevron-right" size={16} color="#AABBD4" />
              </TouchableOpacity>
              {i < notificationItems.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        {/* ── App Settings Group ── */}
        <View style={styles.sectionLabel}>
          <Text style={styles.sectionLabelText}>APP SETTINGS</Text>
        </View>
        <View style={styles.menuCard}>
          {appItems.map((item, i) => (
            <React.Fragment key={i}>
              <TouchableOpacity style={styles.menuItem} onPress={item.onPress} activeOpacity={0.7}>
                <View style={styles.menuIconWrap}>
                  <Feather name={item.icon} size={18} color="#1850B4" />
                </View>
                <View style={styles.menuTextWrap}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.value ? <Text style={styles.menuValue}>{item.value}</Text> : null}
                </View>
                <Feather name="chevron-right" size={16} color="#AABBD4" />
              </TouchableOpacity>
              {i < appItems.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        {/* ── Outlined Log Out Button ── */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
          <Text style={styles.logoutButtonText}>Log out</Text>
        </TouchableOpacity>

        {/* ── Version ── */}
        <Text style={styles.version}>BJCC v1.0 — Powered by Bhashini · Govt of India</Text>
      </ScrollView>

      <LanguageBottomSheet
        visible={langSheetVisible}
        onClose={() => setLangSheetVisible(false)}
        onSelect={setLang}
        selectedLang={lang}
      />

      {/* ── Edit Profile Modal ── */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={editModalVisible}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <LinearGradient
          colors={['#DDD6FE', '#EDE9FE', '#A7F3D0', '#ECFDF5', '#F0FDF4']}
          locations={[0, 0.40, 0.55, 0.80, 1.0]}
          style={styles.modalGradient}
        >
          <Image
            source={require('../../assets/hall-of-justice.png')}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
            opacity={0.16}
          />
          <View style={[styles.modalContainer, { paddingTop: insets.top + 10 }]}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setEditModalVisible(false)} style={styles.modalCloseBtn}>
                <Feather name="chevron-left" size={24} color="#101828" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Edit profile</Text>
              <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.modalScrollContent} showsVerticalScrollIndicator={false}>
              {/* Avatar Circle with Pencil Button */}
              <View style={styles.modalAvatarContainer}>
                <View style={styles.modalAvatarRing}>
                  <View style={styles.modalAvatar}>
                    <Text style={styles.modalAvatarText}>{initials}</Text>
                  </View>
                </View>
                <View style={styles.pencilBadge}>
                  <Feather name="edit-2" size={12} color="#ffffff" />
                </View>
              </View>

              {/* Form Fields */}
              <View style={styles.formContainer}>
                {/* Full name input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Full name</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.textInput}
                      value={editName}
                      onChangeText={setEditName}
                      placeholder="e.g. John Doe"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>
                </View>

                {/* Email input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Email</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.textInput}
                      value={editEmail}
                      onChangeText={setEditEmail}
                      placeholder="e.g. johndoe@gmail.com"
                      placeholderTextColor="#94A3B8"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                </View>

                {/* Password input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Password</Text>
                  <View style={[styles.inputWrapper, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                      style={[styles.textInput, { flex: 1 }]}
                      value={editPassword}
                      onChangeText={setEditPassword}
                      secureTextEntry
                      placeholder="Password"
                      placeholderTextColor="#94A3B8"
                    />
                    <TouchableOpacity onPress={() => Alert.alert('Change Password', 'Enter your new password directly in the field above.')}>
                      <Text style={styles.changeLinkText}>Change</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {/* Save Button */}
              <TouchableOpacity style={styles.saveBtn} onPress={handleSaveChanges} activeOpacity={0.8}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </LinearGradient>
      </Modal>
    </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  rootGradient: { flex: 1, width: '100%', height: '100%' },
  root: { flex: 1, backgroundColor: 'transparent' },
  content: { paddingHorizontal: 20 },

  /* ── Hero ── */
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 8,
  },
  avatarRing: {
    width: 90, height: 90, borderRadius: 45,
    borderWidth: 3, borderColor: 'rgba(0,136,255,0.4)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
    backgroundColor: 'rgba(0,136,255,0.10)',
  },
  avatar: {
    width: 74, height: 74, borderRadius: 37,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  avatarText: {
    color: '#1850B4',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  name: { color: '#101828', fontSize: 20, fontWeight: '700', marginBottom: 4 },
  sub: { color: '#667085', fontSize: 12, textAlign: 'center' },

  /* ── Section label ── */
  sectionLabel: { marginBottom: 8, marginTop: 16 },
  sectionLabelText: {
    color: '#94a3b8', fontSize: 11, fontWeight: '700', letterSpacing: 0.8,
  },

  /* ── Language card ── */
  langCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1, borderColor: 'rgba(16,24,40,0.06)', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 14,
    marginBottom: 4,
    shadowColor: '#101828', shadowOpacity: 0.06, shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 }, elevation: 3,
  },
  langIconWrap: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: '#f2f4f7', alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  langTextWrap: { flex: 1 },
  langNative: { color: '#101828', fontSize: 15, fontWeight: '600' },
  langLabel: { color: '#667085', fontSize: 12, marginTop: 1 },

  /* ── Menu card ── */
  menuCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1, borderColor: 'rgba(16,24,40,0.06)', borderRadius: 20,
    paddingHorizontal: 16,
    shadowColor: '#101828', shadowOpacity: 0.06, shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 }, elevation: 3,
    marginBottom: 4,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, gap: 12,
  },
  menuIconWrap: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: '#f2f4f7', alignItems: 'center', justifyContent: 'center',
  },
  menuTextWrap: { flex: 1 },
  menuLabel: { color: '#101828', fontSize: 14, fontWeight: '500' },
  menuValue: { color: '#667085', fontSize: 12, marginTop: 2 },
  divider: { height: 1, backgroundColor: '#f2f4f7', marginLeft: 48 },

  version: {
    color: '#94a3b8', fontSize: 11, textAlign: 'center', marginTop: 24,
  },
  logoutButton: {
    borderWidth: 1.5,
    borderColor: '#1850B4',
    borderRadius: 999,
    paddingVertical: 14,
    marginHorizontal: 16,
    marginTop: 32,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  logoutButtonText: {
    color: '#1850B4',
    fontSize: 15,
    fontWeight: '700',
  },
  modalGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  modalCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    color: '#101828',
    fontSize: 20,
    fontWeight: '700',
  },
  modalScrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 60,
    alignItems: 'center',
  },
  modalAvatarContainer: {
    position: 'relative',
    marginVertical: 24,
    alignItems: 'center',
  },
  modalAvatarRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'rgba(24,80,180,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(24,80,180,0.06)',
  },
  modalAvatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  modalAvatarText: {
    color: '#1850B4',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pencilBadge: {
    position: 'absolute',
    bottom: 0,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1850B4',
    borderWidth: 2,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#101828',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  formContainer: {
    width: '100%',
    gap: 20,
    marginBottom: 32,
  },
  inputGroup: {
    width: '100%',
    gap: 8,
  },
  inputLabel: {
    color: '#667085',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },
  inputWrapper: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(16,24,40,0.08)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#101828',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  textInput: {
    color: '#101828',
    fontSize: 15,
    fontWeight: '600',
    padding: 0,
  },
  changeLinkText: {
    color: '#1850B4',
    fontSize: 13,
    fontWeight: '700',
  },
  saveBtn: {
    width: '100%',
    backgroundColor: '#1850B4',
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1850B4',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  saveBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
