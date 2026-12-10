import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AnunciosProvider } from '../contextos/AnunciosContexto.js';

import CatalogoTela from './CatalogoTela.js';
import CadastrarAnuncioTela from './CadastrarAnuncioTela.js';
import EditarAnuncioTela from './EditarAnuncioTela.js';
import DetalhesAnuncioTela from './DetalhesAnuncioTela.js';
import AvaliarAnuncioTela from './AvaliarAnuncioTela.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AnunciosProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="CatalogoTela"
          screenOptions={{
            headerStyle: { backgroundColor: '#6E0AD6' },
            headerTintColor: '#fff',
          }}
        >
          <Stack.Screen
            name="CatalogoTela"
            component={CatalogoTela}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CadastrarAnuncioTela"
            component={CadastrarAnuncioTela}
            options={{ title: 'Novo Anúncio' }}
          />
          <Stack.Screen
            name="EditarAnuncioTela"
            component={EditarAnuncioTela}
            options={{ title: 'Editar Anúncio' }}
          />
          <Stack.Screen
            name="DetalhesAnuncioTela"
            component={DetalhesAnuncioTela}
            options={{ title: 'Detalhes' }}
          />
          <Stack.Screen
            name="AvaliarAnuncioTela"
            component={AvaliarAnuncioTela}
            options={{ title: 'Avaliar' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AnunciosProvider>
  );
}
