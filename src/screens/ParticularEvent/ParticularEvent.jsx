import React from 'react';
import {
    View,
    Text,
    Image,
    Pressable,
    ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles'; //estilos de su carpeta
import EventInfoRow from '../../components/EventInfoRow/EventInfoRow';
import EventActionButton from '../../components/EventActionButton/EventActionButton';
import { API_BASE_URL } from '../../utils/api';
import { abrirMapa } from '../../utils/maps'; //chequea validez del link de maps
import { abrirContacto } from '../../utils/links'; //idem para contacto
import { formatEventDate } from '../../utils/formatEventDate';


const ParticularEvent = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { evento } = route.params;

    const imageUrl = `${API_BASE_URL}/images/${evento.img}`;
    const dateString = formatEventDate(evento.date);

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.imageWrapper}>
                    <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />

                    <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </Pressable>
                </View>

                <View style={styles.content}>
                    <Text style={styles.title}>{evento.title}</Text>

                    {/* Modularizado el contenido de texto informativo */}
                    <EventInfoRow icon="location-outline" text={`${evento.venue}, ${evento.city}`} />
                    <EventInfoRow icon="calendar-outline" text={dateString} />
                    <EventInfoRow icon="time-outline" text={`${evento.openTime} - ${evento.closeTime}`} />
                    <EventInfoRow icon="pricetag-outline" text={evento.category} />
                    {/* Modularizado el contenido de botones (instagram y maps*/}
                    <EventActionButton
                        icon="logo-instagram"
                        label="Contacto"
                        onPress={() => abrirContacto(evento.contact)}
                    />
                    <EventActionButton
                        icon="map-outline"
                        label="Ver ubicación"
                        onPress={() => abrirMapa(evento.mapUrl, evento.city)}
                        variant="outline"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ParticularEvent;