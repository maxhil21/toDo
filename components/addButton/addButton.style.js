import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
    button: {
        backgroundColor: '#2F76E5',
        padding: 10,
        width: 100,
        height: 40,
        position: 'absolute',
        right: 25,
        bottom: 25,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: "#7babf6",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,

        elevation: 3,
    },
    txt: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
})