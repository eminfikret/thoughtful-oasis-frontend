import { View, Text, SafeAreaView } from "react-native";
import { RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { updateStore } from "@/redux/slices/slice";

export default function Index() {
    const dispatch = useDispatch()
    dispatch(updateStore("This is text from store"))

    const text = useSelector((state: RootState) => state.slice.value);

    return (
        <SafeAreaView className="flex flex-1 bg-cyan-300">
            <Text className="color-slate-900">{text}</Text>
        </SafeAreaView>
    )
}