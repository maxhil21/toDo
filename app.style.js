import { StyleSheet } from 'react-native';

export const s = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
        justifyContent: 'center',
        paddingHorizontal: 15
    },
    header: {
        flex: 1,
    },
    body: {
        flex: 5,
    },
    footer: {
        height: 70,
        backgroundColor: '#F9F9F9',
    },
    card: {
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    completed: {
        fontSize: 50,
        textAlign: 'center',
        marginTop: 100,
        color: '#ABABAB'
    },
    guide: {
        fontSize: 15,
        textAlign: 'center',
        position: 'absolute',
        bottom: -325,
        right: 15,
        color: '#ABABAB'
    }
});