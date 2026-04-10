import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Importando as telas
import InicioScreen from './src/screens/InicioScreen';
import DisciplinasScreen from './src/screens/DisciplinasScreen';
import TarefasScreen from './src/screens/TarefasScreen';
import PerfilScreen from './src/screens/PerfilScreen';

const Drawer = createDrawerNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Drawer.Navigator
                initialRouteName="Início"
                screenOptions={{
                    headerStyle: { backgroundColor: '#2980b9' }, // Cor do cabeçalho
                    headerTintColor: '#fff', // Cor do texto no cabeçalho
                    drawerActiveTintColor: '#2980b9', // Cor do item ativo no menu
                    drawerInactiveTintColor: '#7f8c8d',
                }}>
                <Drawer.Screen name="Início" component={InicioScreen} />
                <Drawer.Screen name="Disciplinas" component={DisciplinasScreen} />
                <Drawer.Screen name="Tarefas" component={TarefasScreen} />
                <Drawer.Screen name="Perfil" component={PerfilScreen} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
}
