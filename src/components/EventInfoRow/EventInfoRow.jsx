import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles';

const EventInfoRow = ({ icon, text }) => (
    <View style={styles.row}>
        <Ionicons name={icon} size={18} color="#ca780c" />
        <Text style={styles.text}>{text}</Text>
    </View>
);

export default EventInfoRow;
