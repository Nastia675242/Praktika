import { View, Text, Button, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function SearchScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Поиск репетитора</Text>
      <Button title="Открыть анкету" color={colors.main} onPress={() => navigation.navigate('Specialist')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 24, marginBottom: 20 },
});
