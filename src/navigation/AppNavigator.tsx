import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import BottomTabNavigator from './BottomTabNavigator';
import TransportScreen from '../screens/TransportScreen';
import HomeEnergyScreen from '../screens/HomeEnergyScreen';
import FoodScreen from '../screens/FoodScreen';
import WasteScreen from '../screens/WasteScreen';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerType: 'front',
        drawerActiveTintColor: '#4CAF50',
        drawerStyle: { width: 260 },
        headerStyle: { backgroundColor: '#c3e2ad' },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{
          drawerLabel: 'Home',
          headerShown: false,
          drawerIcon: ({ color }: { color: string }) => (
            <Ionicons name="home" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Transport"
        component={TransportScreen}
        options={{
          drawerLabel: 'Transport',
          drawerIcon: ({ color }: { color: string }) => (
            <Ionicons name="car" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Home Energy"
        component={HomeEnergyScreen}
        options={{
          drawerLabel: 'Home Energy',
          drawerIcon: ({ color }: { color: string }) => (
            <Ionicons name="flash" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Food"
        component={FoodScreen}
        options={{
          drawerLabel: 'Food',
          drawerIcon: ({ color }: { color: string }) => (
            <Ionicons name="restaurant" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Waste"
        component={WasteScreen}
        options={{
          drawerLabel: 'Waste',
          drawerIcon: ({ color }: { color: string }) => (
            <Ionicons name="trash" size={20} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}