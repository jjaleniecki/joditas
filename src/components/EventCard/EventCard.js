import React, { memo } from 'react';
import { Text, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { formatEventDate } from '../../utils/formatEventDate';
import { API_BASE_URL } from '../../utils/api';
import styles, { CARD_WIDTH } from './styles';

export { CARD_WIDTH };

const EventCard = ({ item }) => {
    const navigation = useNavigation();
    const dateString = formatEventDate(item.date);
    const imageUrl = item.previewUri || `${API_BASE_URL}/images/${item.img}`;

    const irAlDetalle = () => {
        navigation.navigate('ParticularEvent', { evento: item });
    };

    return (
        <Pressable style={styles.card} onPress={irAlDetalle}>
            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                resizeMode="cover"
            />
            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.cardDate}>{dateString}</Text>
        </Pressable>
    );
};

export default memo(EventCard);