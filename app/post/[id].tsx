import { Text, SafeAreaView } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Index() {
    const { id } = useLocalSearchParams();

    return (
        <SafeAreaView className="flex flex-1 bg-secondary-100">
            <Text className="color-slate-900 font-vegur">Post {id}</Text>
        </SafeAreaView>
    )
}