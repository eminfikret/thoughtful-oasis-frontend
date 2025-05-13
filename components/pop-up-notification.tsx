import React, { useState, useEffect, useRef, useCallback } from 'react';
import {Text, Animated, Easing, TouchableWithoutFeedback, StyleSheet, ViewStyle, TextStyle} from 'react-native';

interface PopupNotificationProps {
  text: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose?: () => void;
  position?: 'top' | 'bottom';
  animationType?: 'slide' | 'fade';
  customStyles?: ViewStyle;
  textStyle?: TextStyle;
}

const PopupNotification: React.FC<PopupNotificationProps> = ({
                                                               text,
                                                               type = 'info',
                                                               duration = 3000,
                                                               onClose,
                                                               position = 'top',
                                                               animationType = 'slide',
                                                               customStyles,
                                                               textStyle
                                                             }) => {
  const [isVisible, setIsVisible] = useState(true);
  const animation = useRef(new Animated.Value(position === 'top' ? -50 : 50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getBackgroundColor = useCallback((): string => {
    switch (type) {
      case 'success':
        return 'rgba(56, 189, 248, 0.9)';
      case 'error':
        return 'rgba(248, 113, 113, 0.9)';
      case 'info':
        return 'rgba(96, 165, 250, 0.9)';
      case 'warning': // Added warning case
        return 'rgba(252, 211, 77, 0.9)';
      default:
        return 'rgba(96, 165, 250, 0.9)';
    }
  }, [type]);

  // Animation functions
  const slideIn = useCallback(() => {
    Animated.timing(animation, {
      toValue: position === 'top' ? 20 : -20,
      duration: 300,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [animation, position]);

  const slideOut = useCallback(() => {
    Animated.timing(animation, {
      toValue: position === 'top' ? -50 : 50,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setIsVisible(false);
      onClose?.();
    });
  }, [animation, position, onClose]);

  const fadeIn = useCallback(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const fadeOut = useCallback(() => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setIsVisible(false);
      onClose?.();
    });
  }, [fadeAnim, onClose]);


  useEffect(() => {
    if (animationType === 'slide') {
      slideIn();
    } else {
      fadeIn();
    }


    closeTimeout.current = setTimeout(() => {
      if (animationType === 'slide') {
        slideOut();
      } else {
        fadeOut();
      }
    }, duration);

    return () => {
      if (closeTimeout.current) {
        clearTimeout(closeTimeout.current);
      }
    };
  }, [duration, slideIn, slideOut, animationType, fadeIn, fadeOut]);

  const clearCloseTimeout = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
    }
  };

  const handleDismiss = () => {
    clearCloseTimeout();
    if (animationType === 'slide') {
      slideOut();
    } else {
      fadeOut();
    }
  };

  if (!isVisible) return null;

  const baseStyle: ViewStyle = {
    position: 'absolute',
    left: 20,
    right: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1000,
    top: position === 'top' ? 0 : undefined,
    bottom: position === 'bottom' ? 0 : undefined,
  };

  const notificationTextStyle: TextStyle = {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  };

  return (
    <TouchableWithoutFeedback onPress={handleDismiss}>
      <Animated.View style={[
        baseStyle,
        customStyles,
        {
          transform: animationType === 'slide'
            ? [{ translateY: animation }]
            : [],
          opacity: animationType === 'fade' ? fadeAnim : 1,
          backgroundColor: getBackgroundColor(),
        }
      ]}>
        <Text style={[notificationTextStyle, textStyle]}>{text}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default PopupNotification;

