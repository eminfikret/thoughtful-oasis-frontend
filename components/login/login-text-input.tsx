import React, { useEffect } from 'react';
import { TextInput, Text, View, StyleSheet, TextInputProps, TextStyle } from 'react-native';
import { useFonts } from 'expo-font';

const VegurMedium = require('../../assets/fonts/Vegur-Medium.otf'); // Corrected path

interface AppTextInputProps extends TextInputProps {
  label: string;
  placeholder: string;
  labelStyle?: TextStyle;
  inputStyle?: TextStyle;
}

const AppTextInput: React.FC<AppTextInputProps> = ({
                                                     label,
                                                     placeholder,
                                                     labelStyle,
                                                     inputStyle,
                                                     ...props
                                                   }) => {
  const [fontsLoaded, error] = useFonts({
    'Vegur-Medium': VegurMedium,
  });

  useEffect(() => {
    if (error) {
      console.error('Failed to load font:', error);
    }
  }, [error]);


  const mergedInputStyle = StyleSheet.flatten([styles.input, inputStyle]);
  const finalLabelStyle = StyleSheet.flatten([
    styles.label,
    labelStyle,
    { fontFamily: fontsLoaded ? 'Vegur-Medium' : undefined, color: '#13436B' },
  ]);

  if (!fontsLoaded) {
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
  }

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
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 24,
    fontSize: 16,
    color: '#000',
  },
});

export default AppTextInput;
