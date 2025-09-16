import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LogoScreen from './components/LogoScreen';
import NoteFormScreen from './components/NoteFormScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LogoScreen">
        <Stack.Screen
          name="LogoScreen"
          component={LogoScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="NoteFormScreen"
          component={NoteFormScreen}
          options={{ title: 'Novo Recado' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;