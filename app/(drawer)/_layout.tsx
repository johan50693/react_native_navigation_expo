import CustomDrawer from "@/components/shared/CustomDrawer";
import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import React from "react";

const DrawerLayout = () => {
    return (
    <Drawer
        drawerContent={CustomDrawer}
        screenOptions={{
            overlayColor: 'rgba(0, 0, 0, 0.5)',
            drawerActiveTintColor: 'indigo',
            headerShadowVisible: false,
            sceneStyle: {
                backgroundColor: 'white'
            },
            
        }}
    >
      <Drawer.Screen
        name="(tabs)" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Tab + Stack',
          headerShown: false,
          drawerLabelStyle: {
            fontFamily: 'DancingScriptBold'
          },
          title: 'Tabs + Stack',
          drawerIcon: ({focused, color, size}) => (
            <Ionicons name="person-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="user/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'User',
          drawerLabelStyle: {
            fontFamily: 'DancingScriptBold'
          },
          title: 'Usuario',
          headerTitleStyle: {
            fontFamily: 'DancingScriptBold'
          },
          drawerIcon: ({focused, color, size}) => (
            <Ionicons name="person-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="schedule/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Schedule',
          drawerLabelStyle: {
            fontFamily: 'DancingScriptBold'
          },
          title: 'Horario',
          headerTitleStyle: {
            fontFamily: 'DancingScriptBold'
          },
          drawerIcon: ({focused, color, size}) => (
            <Ionicons name="calendar-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
    )
}   

export default DrawerLayout