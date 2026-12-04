import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = width * 0.35;

const styles = StyleSheet.create({
    card: { width: CARD_WIDTH, marginLeft: 15 },
    image: { width: '100%', height: CARD_WIDTH * 1.5, backgroundColor: '#333', borderRadius: 8, marginBottom: 5 },
    cardTitle: { color: '#fff', fontSize: 14, fontWeight: '600' },
    cardDate: { color: '#aaa', fontSize: 12 },
});

export default styles;
