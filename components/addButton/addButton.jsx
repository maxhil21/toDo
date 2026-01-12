import {s} from "./addButton.style"
import {Text, TouchableOpacity} from "react-native";

export function AddButton({ onPress }) {
    return (
    <TouchableOpacity onPress={onPress} style={s.button}>
        <Text style={s.txt}>
            + ToDo
        </Text>
    </TouchableOpacity>
    )
}