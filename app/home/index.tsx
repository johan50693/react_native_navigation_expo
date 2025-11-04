import CustomButton from "@/components/shared/CustomButton";
import { Link, router } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
    return (
        <SafeAreaView>
            <View className="px-10 mt-5">

                <Link href="/products" asChild>                
                 <CustomButton color="primary" className="mb-5">ir a productos 2</CustomButton>
                </Link>
                
                <CustomButton color="primary" className="mb-5" onPress={() => router.push('/products')}>
                    Ir a productos
                </CustomButton>

                <CustomButton variant="text-only" color="primary" className="mb-5" onPress={() => router.push('/products')}>
                    Ir a productos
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