import {Text, SafeAreaView, View, StyleSheet} from "react-native";
import LoginBackground from "@/components/login-background";

export default function Index() {
  return (
    <View style={styles.container}>
      <LoginBackground />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
  text: {
    color: "#374151",
    fontFamily: "Vegur",
  },
});