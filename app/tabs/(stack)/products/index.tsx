import { products } from "@/store/products.store";
import { Link } from "expo-router";
import { FlatList, Text, View } from "react-native";

const ProductsScreen = () => {
    return (
        <View className="flex flex-1 px-5">
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View className="mt-5">
                        <Text className="text-2xl font-dancing-bold">{item.title}</Text>
                        <Text className="text-lg font-dancing-bold">{item.description}</Text>

                        <View className="flex flex-row justify-between mt-2">
                            <Text className="text-lg font-dancing-bold">${item.price}</Text>
                            <Link href={`/tabs/(stack)/products/${item.id}`} className="text-primary">
                                Ver
                            </Link>
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

export default ProductsScreen;
