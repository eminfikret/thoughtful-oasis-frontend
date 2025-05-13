import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, DimensionValue } from 'react-native';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  fontSize?: number;
  width?: DimensionValue;
  paddingVertical?: number;
  paddingHorizontal?: number;
  backgroundColor?: string;
  className?: string;
}

const AppButton: React.FC<AppButtonProps> = ({
                                               onPress,
                                               title,
                                               fontSize,
                                               width,
                                               paddingVertical,
                                               paddingHorizontal,
                                               backgroundColor,
                                               className,
                                               ...rest
                                             }) => {
  const textStyle = {
    ...styles.text,
    fontSize: fontSize || 18,
  };

  const baseButtonStyle = {
    ...styles.button,
    width: width || '100%',
    paddingVertical: paddingVertical || 12,
    paddingHorizontal: paddingHorizontal || 32,
    backgroundColor: backgroundColor || '#212529',
  };

  const classNameArray = className ? className.split(' ').map(classNamePart => {
    switch (classNamePart) {
      case 'rounded-full': return { borderRadius: 9999 };
      case 'bg-secondary-300': return { backgroundColor: '#13436B' };
      case 'text-white': return { color: '#fff' };
      case 'px-8': return { paddingHorizontal: 32 };
      case 'py-3': return { paddingVertical: 12 };
      case 'text-lg': return { fontSize: 18 };
      case 'font-bold': return { fontWeight: 'bold' };
      default: return {};
    }
  }) : [];


  return (
    <TouchableOpacity
      style={StyleSheet.flatten([baseButtonStyle, ...classNameArray])}
      onPress={onPress}
      {...rest}
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default AppButton;
