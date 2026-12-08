import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Header } from '@rneui/themed';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../../context/AuthContext';
import LoginForm from './LoginForm';
import CreateEventForm from './CreateEventForm';
import ScreenLayout from '../../components/ScreenLayout/ScreenLayout';

const Login = () => {
    const { isLoggedIn, isLoading } = useAuth();

    return (
        <ScreenLayout>
            {isLoading ? (
                // Mientras chequea AsyncStorage al arrancar la app
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <ActivityIndicator color="#ca780c" size="large" />
                </View>
            ) : isLoggedIn ? (
                <CreateEventForm />
            ) : (
                <LoginForm />
            )}
        </ScreenLayout>
    );
};

export default Login;