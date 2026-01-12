import {StyleSheet} from 'react-native';

export const s = StyleSheet.create({
    footer: {
        flex: 1,
        padding: 10,
        backgroundColor: '#fff',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.29,
        shadowRadius: 4.65,

        elevation: 7,
    },
    txt: {
        fontSize: 15,
        color: '#ABABAB'
    },
});