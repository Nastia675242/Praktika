import { Pressable } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

import LoginScreen from '../screens/LoginScreen';
import SpecialistScreen from '../screens/SpecialistScreen';
import BookingScreen from '../screens/BookingScreen';
import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        animation: 'slide_from_right', // анимация появления экрана
        headerShadowVisible: false,
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: colors.BACKGROUND },
        // своя стрелка назад
        headerLeft: () => (
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.PRIMARY} />
          </Pressable>
        ),
      })}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="Specialist" component={SpecialistScreen} options={{ title: 'Анкета специалиста' }} />
      <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Запись на урок' }} />
    </Stack.Navigator>
  );
}
