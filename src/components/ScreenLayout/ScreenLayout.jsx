import React from 'react';
import { Header } from '@rneui/themed';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';

const ScreenLayout = ({ children }) => (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
        <Header
            statusBarProps={{ barStyle: 'light-content' }}
            placement="center"
            centerComponent={{ text: '+joditas', style: styles.title }}
            containerStyle={styles.header}
        />
        {children}
    </SafeAreaView>
);

export default ScreenLayout;
