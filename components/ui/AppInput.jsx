import { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon,
  isPassword = false,
  keyboardType,
  multiline = false,
  numberOfLines = 1,
  ...restProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  // плавная смена цвета рамки
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: isFocused ? 1 : 0, duration: 200, useNativeDriver: false }).start();
  }, [isFocused]);

  const animatedBorder = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.BORDER, colors.PRIMARY],
  });

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <Animated.View
        style={[
          styles.box,
          { borderColor: error ? colors.ERROR : animatedBorder },
          multiline && { alignItems: 'flex-start' },
        ]}
      >
        {icon && <Ionicons name={icon} size={20} color={colors.TEXT_MUTED} style={styles.icon} />}

        <TextInput
          style={[styles.input, multiline && { height: numberOfLines * 24 + 24, textAlignVertical: 'top' }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.TEXT_MUTED}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={isPassword && secureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...restProps}
        />

        {isPassword && (
          <TouchableOpacity onPress={() => setSecureTextEntry(!secureTextEntry)}>
            <Ionicons
              name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.TEXT_MUTED}
            />
          </TouchableOpacity>
        )}
      </Animated.View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: colors.TEXT, marginBottom: 6 },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    backgroundColor: colors.SURFACE,
    paddingHorizontal: 12,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, minHeight: 48, fontSize: 15, color: colors.TEXT },
  error: { fontSize: 12, color: colors.ERROR, marginTop: 4 },
});
