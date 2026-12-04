import React from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles';

const EventActionButton = ({ icon, label, onPress, variant = 'primary' }) => {
    const isOutlined = variant === 'outline';

    return (
        <Pressable
            style={[styles.button, isOutlined && styles.outline]}
            onPress={onPress}
        >
            <Ionicons
                name={icon}
                size={18}
                color={isOutlined ? '#ca780c' : '#fff'}
            />
            <Text style={[styles.label, isOutlined && styles.outlineLabel]}>
                {label}
            </Text>
        </Pressable>
    );
};

export default EventActionButton;
