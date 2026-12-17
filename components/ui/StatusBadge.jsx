import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

// служебная функция: по статусу возвращает цвета и название
function getStatusConfig(status) {
  switch (status) {
    case 'pending':
      return { text: colors.WARNING, bg: colors.WARNING_SOFT, label: 'Ожидает' };
    case 'in_progress':
      return { text: colors.INFO, bg: colors.INFO_SOFT, label: 'В процессе' };
    case 'completed':
      return { text: colors.SUCCESS, bg: colors.SUCCESS_SOFT, label: 'Выполнено' };
    case 'cancelled':
      return { text: colors.ERROR, bg: colors.ERROR_SOFT, label: 'Отменено' };
    default:
      return { text: colors.TEXT_MUTED, bg: colors.BORDER, label: status };
  }
}

export default function StatusBadge({ status }) {
  const config = getStatusConfig(status);
  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100, // pill-форма
  },
  text: { fontSize: 12, fontWeight: '700' },
});
