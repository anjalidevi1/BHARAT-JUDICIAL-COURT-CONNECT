/**
 * GlassInput — Travel App aesthetic.
 * Light grey input with soft border, rounded, dark text.
 */
import React, { useState, useRef } from 'react';
import { View, TextInput, StyleSheet, Animated } from 'react-native';

export default function GlassInput({
  value, onChangeText, placeholder, style,
  secureTextEntry, returnKeyType, onSubmitEditing,
  autoCapitalize, multiline, numberOfLines, ...props
}) {
  const [focused, setFocused] = useState(false);
  const borderAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setFocused(true);
    Animated.spring(borderAnim, { toValue: 1, useNativeDriver: false, speed: 20 }).start();
  };
  const handleBlur = () => {
    setFocused(false);
    Animated.spring(borderAnim, { toValue: 0, useNativeDriver: false, speed: 20 }).start();
  };

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(16,24,40,0.12)', '#101828'],
  });

  return (
    <Animated.View style={[styles.wrap, { borderColor }, style]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#98a2b3"
        style={styles.input}
        secureTextEntry={secureTextEntry}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        numberOfLines={numberOfLines}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#f2f4f7',
    borderRadius: 18,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
  },
  input: {
    color: '#101828',
    fontSize: 14,
    fontWeight: '400',
  },
});
