import { products } from "@/store/products.store";
import { Redirect, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const ProductScreen = () => {

    const {id} = useLocalSearchParams();

    const product = products.find((product) => product.id === id);


    if (!product) {
        return <Redirect href="/drawer/tabs/products" />;
    }

    return (
        <View className="px-5 mt-5">
            <Text className="text-2xl font-dancing-bold">{product.title}</Text>
            <Text className="text-lg font-dancing-bold">{product.description}</Text>
            <Text className="text-lg font-dancing-bold">${product.price}</Text>
        </View>
    );
};

export default ProductScreen;