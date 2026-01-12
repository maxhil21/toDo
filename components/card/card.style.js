import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        height: 115,
        paddingHorizontal: 20,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'space-evenly',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },
    title: {
        fontSize: 25,
    },
    check: {
        height: 30,
        width: 30,
    }
});