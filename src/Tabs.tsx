import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import TabBar from './components/TabBar';
import HomeScreen from './screens/HomeScreen';
import PlaceholderScreen from './screens/PlaceholderScreen';

const Tab = createBottomTabNavigator();

// Only Home is real; the task allows the rest to be placeholders.
export default function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} />}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="My Courses" component={PlaceholderScreen} />
      <Tab.Screen name="Scoreboard" component={PlaceholderScreen} />
      <Tab.Screen name="Community" component={PlaceholderScreen} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} />
    </Tab.Navigator>
  );
}
