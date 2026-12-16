import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

import SearchScreen from '../screens/SearchScreen';
import LessonsScreen from '../screens/LessonsScreen';
import ChatsScreen from '../screens/ChatsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // отключаем стандартную шапку
        tabBarActiveTintColor: colors.main,
        tabBarInactiveTintColor: colors.inactive,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Search') iconName = 'search-outline';
          if (route.name === 'Lessons') iconName = 'calendar-outline';
          if (route.name === 'Chats') iconName = 'chatbubble-outline';
          if (route.name === 'Profile') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Поиск' }} />
      <Tab.Screen name="Lessons" component={LessonsScreen} options={{ title: 'Уроки' }} />
      <Tab.Screen name="Chats" component={ChatsScreen} options={{ title: 'Чаты' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
    </Tab.Navigator>
  );
}
