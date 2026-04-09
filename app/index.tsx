import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import { RootStackParamList } from './types/navigation';
import LoginScreens from './screens/LoginScreens';
import HomeScreen from './screens/HomeScreen';
import PerfilScreen from './screens/PerfilScrrens'; 

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Stack.Navigator initialRouteName =  "Login" 
    screenOptions={{ headerShown: false }}
    >
      <Stack.Screen 
        name = "Login" 
        component={LoginScreens} 
        options={{ title: 'Acesso', headerShown: false }}
      />
      <Stack.Screen 
        name = "Home" 
        component={HomeScreen} 
        options={{ title: 'Dashboard Principal'}}
      />

      <Stack.Screen
        name = "Perfil"
        component={require('./screens/PerfilScrrens').default}
        options={{ title: 'Perfil do Usuário' }}
      />

    </Stack.Navigator>
  );
}