import { NavigationContainer } from '@react-navigation/native';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import AppNavigator from './src/navigation/AppNavigator';
import { TaskProvider } from './src/context/TaskContext';
import { GoalProvider } from './src/context/GoalContext';

export default function App() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <TaskProvider>
      <GoalProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </GoalProvider>
    </TaskProvider>
  );
}
