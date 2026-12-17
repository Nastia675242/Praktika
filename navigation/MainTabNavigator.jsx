import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

import SearchScreen from '../screens/SearchScreen';
import LessonsScreen from '../screens/LessonsScreen';
import ChatsScreen from '../screens/ChatsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        animation: 'fade',
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,
        tabBarStyle: {
          height: 64,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: colors.CARD,
          borderTopWidth: 1,
          borderTopColor: colors.BORDER,
          elevation: 8, // тень на Android
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Search') iconName = focused ? 'search' : 'search-outline';
          if (route.name === 'Lessons') iconName = focused ? 'calendar' : 'calendar-outline';
          if (route.name === 'Chats') iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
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
