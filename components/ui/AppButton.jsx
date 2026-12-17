import { TouchableOpacity, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

const variants = {
  primary: { bg: colors.PRIMARY, border: colors.PRIMARY, text: '#FFFFFF' },
  secondary: { bg: colors.PRIMARY_SOFT, border: colors.PRIMARY_SOFT, text: colors.PRIMARY },
  outline: { bg: 'transparent', border: colors.PRIMARY, text: colors.PRIMARY },
  danger: { bg: colors.ERROR, border: colors.ERROR, text: '#FFFFFF' },
};

const sizes = {
  sm: { height: 36, fontSize: 13, paddingHorizontal: 12 },
  md: { height: 48, fontSize: 15, paddingHorizontal: 16 },
  lg: { height: 56, fontSize: 17, paddingHorizontal: 20 },
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  style,
}) {
  const v = variants[variant];
  const s = sizes[size];
  const isBlocked = disabled || loading; // при загрузке нажатия тоже блокируем

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isBlocked}
      activeOpacity={0.7}
      style={[
        styles.button,
        { backgroundColor: v.bg, borderColor: v.border, height: s.height, paddingHorizontal: s.paddingHorizontal },
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : (
        <>
          {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
          <Text style={[styles.text, { color: v.text, fontSize: s.fontSize }]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
  },
  text: { fontWeight: '600' },
  icon: { marginRight: 8 },
  disabled: { opacity: 0.5 },
});
