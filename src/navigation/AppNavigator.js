import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import DashboardScreen from '../screens/DashboardScreen';
import TaskListScreen from '../screens/TaskListScreen';
import AddEditTaskScreen from '../screens/AddEditTaskScreen';
import GoalsScreen from '../screens/GoalsScreen';
import ProgressScreen from '../screens/ProgressScreen';
import { colors, fonts } from '../theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tabIcons = { Home: 'home', Tasks: 'checkbox', Goals: 'flag', Progress: 'stats-chart' };

// Look of the title bar at the top of every screen.
const header = {
  headerStyle: { backgroundColor: colors.background },
  headerTitleStyle: { fontFamily: fonts.bold, fontSize: 22, color: colors.text },
  headerTintColor: colors.text,
  headerShadowVisible: false,
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...header,
        headerTitleAlign: 'left',
        sceneStyle: { backgroundColor: colors.background },
        tabBarIcon: ({ color }) => <Ionicons name={tabIcons[route.name]} size={22} color={color} />,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: fonts.semiBold, fontSize: 11, lineHeight: 15 },
      })}
    >
      <Tab.Screen name="Home" component={DashboardScreen} options={{ headerTitle: 'StudySync' }} />
      <Tab.Screen name="Tasks" component={TaskListScreen} />
      <Tab.Screen name="Goals" component={GoalsScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ ...header, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="AddEditTask" component={AddEditTaskScreen} options={{ title: 'Add / Edit Task' }} />
    </Stack.Navigator>
  );
}
