import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const App = () => {
    return (
        <SafeAreaView style={{ flex: 1}}>
            <View className="items-center justify-center">
                <Text className="text-4xl font-dancing-bold text-secondary">
                    Prueba de color 1
                </Text>
                <Text className="text-4xl font-dancing-bold text-primary">
                    Prueba de color 2
                </Text>
            </View>
        </SafeAreaView>
    );
};  

export default App;