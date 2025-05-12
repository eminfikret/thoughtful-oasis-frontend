import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import CheckIcon from "@/assets/icons/CheckIcon";
import CrossIcon from "@/assets/icons/CrossIcon";

const ICON_SIZE = 60;

export default function PatternedBackground() {
  const { width, height } = Dimensions.get("screen");
  const numColumns = Math.ceil(width / ICON_SIZE);
  const numRows = Math.ceil(height / ICON_SIZE);
  const pattern = [];

  for (let i = 0; i < numRows; i++) {
    for (let j = 0; j < numColumns; j++) {
      const isCheck = (i + j) % 2 === 0;
      pattern.push({
        id: `${i}-${j}`,
        isCheck,
      });
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.iconGrid}>
        {pattern.map((item) => (
          item.isCheck ? (
            <CheckIcon
              key={item.id}
              width={ICON_SIZE - 12}
              height={ICON_SIZE - 12}
              fill="#2FA1FF"
              style={styles.icon}
            />
          ) : (
            <CrossIcon
              key={item.id}
              width={ICON_SIZE - 12}
              height={ICON_SIZE - 12}
              fill="#2FA1FF"
              style={styles.icon}
            />
          )
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  iconGrid: {
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
  },
  icon: {
    margin: 6,
    opacity: 0.5,
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
});
