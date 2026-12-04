import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#ca780c',
        borderRadius: 8,
        paddingVertical: 14,
        marginTop: 16,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#ca780c',
    },
    label: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    outlineLabel: {
        color: '#ca780c',
    },
});

export default styles;
