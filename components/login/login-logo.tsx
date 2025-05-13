import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useFonts } from "expo-font";

const VegurBold = require("../../assets/fonts/Vegur-Bold.otf");

const Logo = () => {
   const [fontLoaded, error] = useFonts({
      "Vegur-Bold": VegurBold,
   });


   if (!fontLoaded ) {
      return (
         <View style={styles.container}>
            <Text>Loading...</Text>
         </View>
      );
   }

   if (error) {
      return (
         <View style={styles.container}>
            <Text>Error loading font.</Text>
         </View>
      );
   }

   return (
      <View style={styles.container}>
         <Image
            source={require("../../assets/images/logo_short.png")}
            style={styles.hexagram}
         />
         <View style={styles.textContainer}>
            <Text style={styles.thoughtful}>Thoughtful</Text>
            <Text style={styles.oasis}>Oasis</Text>
         </View>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
   },
   textContainer: {
      flexDirection: "column",
   },
   thoughtful: {
      fontFamily: "Vegur-Bold",
      fontSize: 24,
      color: "#000",
   },
   oasis: {
      fontFamily: "Vegur-Bold",
      fontSize: 24,
      color: "#000",
   },
   hexagram: {
      width: 50,
      height: 50,
      resizeMode: "contain",
   },
});

export default Logo;
