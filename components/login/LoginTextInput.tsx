import { TextInput, Text, View, StyleSheet, TextInputProps, TextStyle } from "react-native";
import {FC} from "react";

interface AppTextInputProps extends TextInputProps {
  label: string;
  placeholder: string;
  labelStyle?: TextStyle;
  inputStyle?: TextStyle;
}

const AppTextInput: FC<AppTextInputProps> = ({
                                                     label,
                                                     placeholder,
                                                     labelStyle,
                                                     inputStyle,
                                                     ...props
                                                   }) => {


  const mergedInputStyle = StyleSheet.flatten([
    styles.input,
    inputStyle,
    {fontFamily: "Vegur-Light", color: "black"},
  ]);
  const finalLabelStyle = StyleSheet.flatten([
    styles.label,
    labelStyle,
    { fontFamily: "Vegur-Medium", color: "#13436B" },
  ]);

  return (
    <View style={styles.container}>
      <Text style={finalLabelStyle}>{label}</Text>
      <TextInput
        style={mergedInputStyle}
        placeholder={placeholder}
        placeholderTextColor="#B0B0B0"
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 24,
    fontSize: 16,
    color: "#000",
  },
});

export default AppTextInput;
