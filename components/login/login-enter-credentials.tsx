import React, {useState} from 'react';
import { View } from 'react-native';
import Logo from './login-logo';
import AppTextInput from './login-text-input';
import AppButton from '../button';
import PopupNotification from "@/components/pop-up-notification";
import request from "@/api/request";

const LoginCredentials = () => {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log(username, password);
      const response = await request({
        endpoint: '/api/v1/users/login/',
        method: 'POST',
        data: {
          username: username,
          password: password,
        },
      });
      console.log('Login successful:', response);
    } catch (err: any) {
      setError(err.message || 'Login failed');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="w-full">
      <View className="w-full max-w-sm mx-auto flex flex-col items-stretch">
        <Logo />
        <View style={{ marginTop: 16 }} className="w-full flex flex-col items-stretch">
          <AppTextInput
            label="Username"
            placeholder="Enter your username"
            autoCapitalize="none"
            autoCorrect={false}
            value={username}
            onChangeText={setUsername}
          />
          <View className="mt-4" />
          <AppTextInput
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {error && (
            <PopupNotification text={error} type={"error"} />
          )}
          <AppButton
            title="Log In"
            onPress={() => {
              handleLogin()
            }}
            className="bg-secondary-300 text-white rounded-full px-8 py-3 mt-6"
          />
        </View>
      </View>
    </View>
  );
};

export default LoginCredentials;
