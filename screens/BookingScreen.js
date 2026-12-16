import { View, Text, Button, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function BookingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Запись на урок</Text>
      <Button title="Подтвердить запись" color={colors.main} onPress={() => navigation.navigate('Main')} />
      <View style={{ height: 10 }} />
      <Button title="Назад" color={colors.inactive} onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 24, marginBottom: 20 },
});
