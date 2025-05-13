import React from 'react';
import { View } from 'react-native';
import Logo from './login-logo';
import AppTextInput from './login-text-input';
import AppButton from '../button';

const LoginCredentials = () => {
  return (
    <View className="w-full">
      <View className="w-full max-w-sm mx-auto flex flex-col items-stretch">
        <Logo />
        <View style={{ marginTop: 16 }} className="w-full flex flex-col items-stretch">
          <AppTextInput
            label="Email"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View className="mt-4" />
          <AppTextInput
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
          />
          <AppButton
            title="Log In"
            onPress={() => {
              console.log('Login button pressed');
            }}
            className="bg-secondary-300 text-white rounded-full px-8 py-3 mt-6"
          />
        </View>
      </View>
    </View>
  );
};

export default LoginCredentials;
