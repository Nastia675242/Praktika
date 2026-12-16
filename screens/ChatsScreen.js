import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function ChatsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Чаты</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 24 },
});
