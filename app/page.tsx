import { View, Text, SafeAreaView } from "react-native";
import { RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { updateStore } from "@/redux/slices/slice";

export default function Index() {
    const dispatch = useDispatch()
    dispatch(updateStore("This is text from store"))

    const text = useSelector((state: RootState) => state.slice.value);

    return (
        <SafeAreaView className="flex flex-1 bg-secondary-100">
            <Text className="color-slate-900 font-vegur">{text}</Text>
            <Text className="color-slate-900 font-vegur-bold">{text}</Text>
            <Text className="color-slate-900 font-vegur-medium">{text}</Text>
            <Text className="color-slate-900 font-vegur-light">{text}</Text>
        </SafeAreaView>
    )
}