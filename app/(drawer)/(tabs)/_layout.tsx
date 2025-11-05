import { Ionicons } from "@expo/vector-icons"
import { Tabs } from "expo-router"

    
const tabLayout = () => {
    return (
        <Tabs screenOptions={{ 
            tabBarActiveTintColor: 'green',
            
            headerShown: false,
            headerShadowVisible: false,
            headerTitleStyle: {
                fontFamily: 'DancingScriptBold'
            },

            tabBarStyle:{
                backgroundColor: 'white'
            },
        }}>

            <Tabs.Screen
                name="(stack)"
                options={{
                title: 'Stack',
                tabBarIcon: ({ color }) => <Ionicons size={28} name="person-outline" color={color} />,
                }}
            />

            <Tabs.Screen
                name="home/index"
                options={{
                title: 'Home tab',
                headerShown: true,
                tabBarIcon: ({ color }) => <Ionicons size={28} name="home-outline" color={color} />,
                }}
            />
            <Tabs.Screen
                name="favorites/index"
                options={{
                title: 'Favorites tab',
                headerShown: true,
                tabBarIcon: ({ color }) => <Ionicons size={28} name="star-outline" color={color} />,
                }}
            />
        </Tabs>
    )
}

export default tabLayout
