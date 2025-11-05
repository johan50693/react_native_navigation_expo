import { Ionicons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { router, Stack, useNavigation } from "expo-router";

const StackLayout = () => {

    const navigation = useNavigation();

    const onHeaderLeftClick = (canGoBack: boolean | undefined) => {
        if(canGoBack){
            router.back();
            return;
        }else{
            navigation.dispatch(DrawerActions.toggleDrawer);
        }
    }
    
    return (
        <Stack
            screenOptions={{
                headerShadowVisible: false,
                headerShown: true,
                contentStyle: {
                    backgroundColor: 'white'
                },
                headerTitleStyle: {
                    fontFamily: 'DancingScriptBold'
                },
                headerLeft: ({tintColor,canGoBack}) => (
                    <Ionicons
                        className="mr-5"
                        name={canGoBack ? 'arrow-back' : 'menu'}
                        size={28}
                        color={tintColor}
                        onPress={() => onHeaderLeftClick(canGoBack)}
                    />
                ),
            }}
        >
            <Stack.Screen name="home/index" options={{ title: 'Inicio' }} />
            <Stack.Screen name="products/index" options={{ title: 'Productos' }} />
            <Stack.Screen name="profile/index" options={{ title: 'Perfil' }} />
            <Stack.Screen name="settings/index" options={{ title: 'Ajustes' }} />
            <Stack.Screen name="products/[id]" options={{ title: 'Producto' }} />
        </Stack>
    );
};

export default StackLayout;