import CustomButton from "@/components/shared/CustomButton";
import { DrawerActions } from "@react-navigation/native";
import { Link, router, useNavigation } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {

    const navigation = useNavigation();

    const onToggleDrawer = () => {
        navigation.dispatch(DrawerActions.toggleDrawer);
    }

    return (
        <SafeAreaView>
            <View className="px-10 mt-5">
                
                <CustomButton color="primary" className="mb-5" onPress={() => router.push('/products')}>
                    Productos
                </CustomButton>

                <CustomButton color="secondary" className="mb-5" onPress={() => router.push('/profile')}>
                    Perfil
                </CustomButton>
                
                <CustomButton color="tertiary" className="mb-5" onPress={() => router.push('/settings')}>
                    Ajustes
                </CustomButton>

                <Link href="/products" asChild>                
                    <CustomButton variant="text-only" color="primary" className="mb-5">
                        Cerrar
                    </CustomButton>
                </Link>

                <CustomButton color="primary" className="mb-5" onPress={onToggleDrawer}>
                    Abrir Menu
                </CustomButton>

                {/* <Text>HomeScreen</Text>

                <Link className="mb-5" href="/products">
                    <Text>Ir a productos</Text>
                </Link>

                <Link className="mb-5" href="/profile">
                    <Text>Ir a perfil</Text>
                </Link>

                <Link className="mb-5" href="/settings">
                    <Text>Ir a ajustes</Text>
                </Link> */}
            </View>
        </SafeAreaView>
    );
};

export default HomeScreen;