import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function LessonsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мои уроки</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 24 },
});
